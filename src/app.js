import { loadStudyContent, markdownToHtml } from "./content.js";
import { loadState, saveState } from "./storage.js";

const root = document.querySelector("#view-content");
const notice = document.querySelector("#notice");
const breadcrumb = document.querySelector("#breadcrumb");
const searchInput = document.querySelector("#global-search");
const searchResults = document.querySelector("#search-results");
const sidebar = document.querySelector("#sidebar");
const scrim = document.querySelector("#sidebar-scrim");
const navButtons = [...document.querySelectorAll(".nav-link")];
const stateResult = loadState();
let state = stateResult.state;
let data = { chapters: [], mcqs: [], mcqFacts: [], textbookMcqs: [], aptitudeMcqs: [], physics: [], english: null };
let currentView = "dashboard";
let englishScreen = "dashboard";
let englishModuleId = null;
let englishWordIndex = 0;
let englishStoryChapter = 0;
let revisionCard = null;
let currentChapterId = null;
let currentEntryId = null;
let practice = null;
let activeTest = null;
let testTimer = null;
let noticeTimer = null;

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
const cleanTitle = (value = "") => {
  const match = String(value).match(/\s+(?:—|–|-)\s+(.+)$/);
  return (match ? match[1] : String(value)).trim();
};
const escapeTitleHtml = (value = "") => escapeHtml(cleanTitle(value));
const allEntries = () => data.chapters.flatMap((chapter) => chapter.entries.map((entry) => ({ ...entry, chapter })));
const findEntry = (id) => allEntries().find((item) => item.id === id);
const findChapter = (id) => data.chapters.find((chapter) => chapter.id === id);
const keyedMcqs = () => data.mcqs.filter((question) => question.answer);
const physicsChapters = () => data.physics;
const physicsMcqs = () => physicsChapters().flatMap((chapter) => chapter.questions);
const isPhysicsTextbookMcq = (question) => question.type === "Textbook MCQ" || question.source === "Textbook exercise";
const physicsTextbookMcqs = () => physicsChapters().flatMap((chapter) =>
  chapter.questions.filter(isPhysicsTextbookMcq)
);
const physicsAptitudeMcqs = () => physicsChapters().flatMap((chapter) =>
  chapter.questions.filter((question) => !isPhysicsTextbookMcq(question))
);
const englishMcqs = () => data.english?.questions || [];
const allMcqs = () => [...data.mcqs, ...data.textbookMcqs, ...data.aptitudeMcqs, ...physicsMcqs(), ...englishMcqs()];
const findMcq = (id) => allMcqs().find((question) => question.id === id);
const poolQuestions = (pool) => pool === "english" ? englishMcqs()
  : pool === "physics" ? physicsMcqs()
  : pool === "physics-book" ? physicsTextbookMcqs()
    : pool === "physics-aptitude" ? physicsAptitudeMcqs()
      : pool === "aptitude" ? data.aptitudeMcqs
        : pool === "book" ? data.textbookMcqs
          : keyedMcqs();

function persist() {
  if (!saveState(state)) showNotice("Progress could not be saved in this browser. Check storage settings.", true);
  updateBookmarkCount();
}

function showNotice(message, error = false) {
  if (!error) message = `✓ ${message}`;
  notice.textContent = message;
  notice.classList.toggle("notice-error", error);
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, error ? 6000 : 2200);
}

function updateBookmarkCount() {
  document.querySelector("#bookmark-count").textContent = String(state.bookmarks.length);
}

let lastScreen = "";
function updateNav(view) {
  document.documentElement.classList.toggle("english-theme", view === "english");
  const screen = `${view}|${currentView === view && (practice || activeTest) ? "run" : ""}|${view === "chapters" ? currentChapterId : ""}`;
  if (screen !== lastScreen) {
    lastScreen = screen;
    root.classList.remove("view-enter"); void root.offsetWidth; root.classList.add("view-enter");
    window.scrollTo(0, 0);
  }
  currentView = view;
  navButtons.forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  const labels = {
    dashboard: ["Overview", "Dashboard"],
    chapters: ["Study library", "Computer Science"],
    mcqs: ["Practice", "Chapter MCQs"],
    aptitude: ["Practice", "Aptitude"],
    physics: ["Study library", "Physics"],
    english: ["Practice", "English Aptitude"],
    tests: ["Practice", "Practice Tests"],
    bookmarks: ["Your study", "Bookmarks"],
    progress: ["Your study", "Progress"]
  };
  const crumb = labels[view] || ["Study library", "Chapter notes"];
  breadcrumb.innerHTML = `${escapeHtml(crumb[0])} <span>/</span> ${escapeHtml(crumb[1])}`;
  closeSidebar();
}

function chapterPercent(chapter) {
  if (!chapter?.entries.length) return 0;
  return Math.round(chapter.entries.filter((entry) => state.completed.includes(entry.id)).length / chapter.entries.length * 100);
}

function completedChapters() {
  return data.chapters.filter((chapter) => chapter.entries.length && chapterPercent(chapter) === 100).length;
}

function mcqStats() {
  const attempts = state.attempts;
  return {
    total: attempts.length,
    correct: attempts.filter((attempt) => attempt.correct === true).length,
    incorrect: attempts.filter((attempt) => attempt.correct === false).length
  };
}

function greeting() {
  const hour = new Date().getHours();
  return hour < 5 ? "Burning the midnight oil." : hour < 12 ? "Good morning." : hour < 18 ? "Good afternoon." : "Good evening.";
}

const ringSvg = (percent, size = 44) => `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" pathLength="100"/><circle class="ring-fill" cx="18" cy="18" r="15" pathLength="100" stroke-dasharray="${percent} 100"/></svg>`;
const tileIcon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

function renderDashboard() {
  updateNav("dashboard");
  const stats = mcqStats();
  const recent = state.lastStudy ? findEntry(state.lastStudy.entryId) : null;
  const overall = overallProgress();
  const accuracy = stats.total ? Math.round(stats.correct / stats.total * 100) : null;
  const rows = data.chapters.map((chapter) => {
    const percent = chapterPercent(chapter);
    const done = chapter.entries.filter((entry) => state.completed.includes(entry.id)).length;
    return `<button class="chapter-row" data-open-chapter="${chapter.id}">
      <span class="ring-wrap">${ringSvg(percent)}<b>${chapter.number}</b></span>
      <span class="chapter-row-text"><strong>${escapeTitleHtml(chapter.title)}</strong><small>${escapeHtml(chapter.subtitle)}</small></span>
      <span class="chapter-row-meta"><b>${percent}%</b><small>${done}/${chapter.entries.length} topics</small></span>
      <span class="chapter-row-go" aria-hidden="true">›</span>
    </button>`;
  }).join("");
  root.innerHTML = `
    <div class="page-heading">
      <div><h1>${greeting()}</h1><p class="muted">${recent ? "Pick up where you left off." : "Choose a chapter to begin your revision."}</p></div>
      <span class="date-stamp">${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</span>
    </div>
    <section class="hero-card">
      <div class="hero-copy">
        <p class="eyebrow">${recent ? "Continue learning" : "Get started"}</p>
        ${recent ? `<h2>${escapeTitleHtml(recent.title)}</h2><p>${escapeTitleHtml(recent.chapter.title)} · ${escapeTitleHtml(recent.section)}</p><button class="button button-primary" data-continue="${recent.chapter.id}" data-entry="${recent.id}">Continue reading <span>→</span></button>`
          : `<h2>Start with Chapter 1</h2><p>Your most recent topic will appear here so you can jump straight back in.</p><button class="button button-primary" data-open-chapter="chapter-1">Open Chapter 1 <span>→</span></button>`}
      </div>
      <div class="hero-ring">${ringSvg(overall, 132)}<div><strong>${overall}%</strong><small>notes covered</small></div></div>
    </section>
    <section class="quick-grid" aria-label="Quick actions">
      <button class="quick-tile" id="dash-quick">${tileIcon('<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>')}<strong>Quick revision</strong><small>${data.textbookMcqs.length} MCQs, all units</small></button>
      <button class="quick-tile" data-view="tests">${tileIcon('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 3h5"/>')}<strong>Timed test</strong><small>Simulate the exam</small></button>
      <button class="quick-tile" data-view="aptitude">${tileIcon('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>')}<strong>Aptitude</strong><small>${data.aptitudeMcqs.length} entry-test MCQs</small></button>
      <button class="quick-tile" data-view="physics">${tileIcon('<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8"/>')}<strong>Physics</strong><small>${physicsMcqs().length} Class 12 MCQs</small></button>
      <button class="quick-tile" data-view="english">${tileIcon('<path d="M5 19V5l14 14V5M5 12h14"/>')}<strong>English Aptitude</strong><small>Vocabulary, lessons &amp; tests</small></button>
      <button class="quick-tile" data-view="bookmarks">${tileIcon('<path d="M7 4h10v16l-5-3.5L7 20z"/>')}<strong>Bookmarks</strong><small>${state.bookmarks.length} saved</small></button>
    </section>
    <section class="dash-stats">
      <div><span>Chapters completed</span><strong>${completedChapters()}<small> / ${data.chapters.length}</small></strong></div>
      <div><span>Questions answered</span><strong>${stats.total}</strong></div>
      <div><span>Accuracy</span><strong>${accuracy === null ? "—" : accuracy}<small>${accuracy === null ? "" : "%"}</small></strong></div>
      <div><span>Tests taken</span><strong>${state.tests.length}</strong></div>
    </section>
    <section class="chapters-panel">
      <div class="section-heading"><h2>Computer Science</h2><button class="text-button" data-view="chapters">All chapters <span>↗</span></button></div>
      <div class="chapter-rows">${rows}</div>
    </section>`;
  root.querySelector("#dash-quick")?.addEventListener("click", () => startPractice("all", null, "book"));
  bindNavigationActions();
}

function overallProgress() {
  const entries = allEntries();
  return entries.length ? Math.round(entries.filter((entry) => state.completed.includes(entry.id)).length / entries.length * 100) : 0;
}

function renderChapters() {
  updateNav("chapters");
  const cards = data.chapters.map((chapter) => {
    const percent = chapterPercent(chapter);
    return `<article class="library-card">
      <div class="library-card-head"><span class="chapter-number">CHAPTER ${String(chapter.number).padStart(2, "0")}</span><span class="card-progress">${percent}%</span></div>
      <h2>${escapeTitleHtml(chapter.title)}</h2><p class="chapter-subtitle">${escapeHtml(chapter.subtitle)}</p>
      <p class="muted">${escapeHtml(chapter.description)}</p>
      <div class="library-card-bottom"><span>${chapter.entries.length} topics</span><span class="progress-track"><span style="width:${percent}%"></span></span><button class="button button-secondary" data-open-chapter="${chapter.id}">Open notes <span>→</span></button></div>
    </article>`;
  }).join("");
  root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">STUDY LIBRARY</p><h1>Computer Science</h1><p class="muted">Six chapters, organized from your supplied exam notes.</p></div></div><div class="library-grid">${cards}</div>`;
  bindNavigationActions();
}

function renderChapter(chapterId, entryId = null) {
  const chapter = findChapter(chapterId);
  if (!chapter) return renderChapters();
  currentChapterId = chapterId;
  const entries = chapter.entries;
  const initialEntry = entries.find((entry) => entry.id === entryId) || entries[0];
  currentEntryId = initialEntry?.id || null;
  updateNav("chapters");
  if (!initialEntry) {
    root.innerHTML = `<div class="empty-state"><p class="eyebrow">CHAPTER ${chapter.number}</p><h1>${escapeTitleHtml(chapter.title)}</h1><p>The supplied source could not be indexed into topics.</p></div>`;
    return;
  }
  const sections = [...new Set(entries.map((entry) => entry.section))];
  const sidebarItems = sections.map((section) => `<div class="reader-group"><span>${escapeHtml(section)}</span>${entries.filter((entry) => entry.section === section).map((entry) => `<button class="reader-link ${entry.id === initialEntry.id ? "selected" : ""} ${state.completed.includes(entry.id) ? "is-done" : ""}" data-reader-entry="${entry.id}"><span class="reader-marker">${state.completed.includes(entry.id) ? "✓" : "○"}</span><span>${escapeTitleHtml(entry.title)}</span></button>`).join("")}</div>`).join("");
  const noteCards = entries.map((entry, index) => {
    const completed = state.completed.includes(entry.id);
    const bookmarked = state.bookmarks.includes(entry.id);
    const isLongQuestion = /long question/i.test(entry.section) && !/— overview$/i.test(entry.title);
    const answerLabel = /short question/i.test(entry.section) ? "SHORT QUESTION · 3 MARKS"
      : isLongQuestion ? "LONG QUESTION · 10 MARKS"
        : /definition/i.test(entry.section) ? "KEY DEFINITION" : "STUDY NOTES";
    const content = entry.html
      ? `<div class="rich-content">${entry.html}</div>`
      : `<div class="plain-content">${escapeHtml(entry.text || "No answer text was found in the supplied source.")}</div>`;
    return `<article class="note-entry ${isLongQuestion ? "note-entry-long" : ""}" id="${entry.id}" data-note-entry="${entry.id}" data-note-title="${escapeTitleHtml(entry.title)}">
      <header class="note-entry-header"><div><div class="note-entry-meta"><span>${escapeHtml(entry.section)}</span>${entry.reference ? `<span class="note-reference">${escapeHtml(entry.reference)}</span>` : ""}</div><h2>${escapeTitleHtml(entry.title)}</h2></div><button class="icon-button bookmark-button ${bookmarked ? "bookmarked" : ""}" data-toggle-bookmark="${entry.id}" aria-label="${bookmarked ? "Remove bookmark" : "Bookmark topic"}">${bookmarked ? "◆" : "◇"}</button></header>
      <div class="note-answer-label ${isLongQuestion ? "note-answer-label-long" : ""}">${answerLabel}</div>${content}
      <footer class="note-entry-footer"><span>Topic ${index + 1} of ${entries.length}</span><button class="button ${completed ? "button-complete" : "button-secondary"}" data-complete="${entry.id}">${completed ? "✓ Completed" : "Mark complete"}</button></footer>
    </article>`;
  }).join("");
  root.innerHTML = `
    <div class="reader-layout">
      <aside class="reader-sidebar"><button class="back-link" data-view="chapters">← All chapters</button><div class="reader-chapter-label">CHAPTER ${String(chapter.number).padStart(2, "0")}</div><h2>${escapeHtml(chapter.title)}</h2><div class="reader-progress-label"><span>Topics completed</span><strong data-chapter-percent>${chapterPercent(chapter)}%</strong></div><div class="progress-track"><span data-chapter-progress style="width:${chapterPercent(chapter)}%"></span></div><label class="reader-search"><span aria-hidden="true">⌕</span><input id="chapter-search" type="search" placeholder="Search in chapter" aria-label="Search within this chapter"></label><div class="reader-topic-list">${sidebarItems}</div></aside>
      <div class="reader-main">
        <header class="reader-main-header"><p class="eyebrow">CHAPTER ${String(chapter.number).padStart(2, "0")} · ${escapeHtml(chapter.subtitle)}</p><h1>${escapeHtml(chapter.title)}</h1><p>${escapeHtml(chapter.description)}</p><div class="reader-source">From ${escapeHtml(chapter.source)} <a class="source-link" href="${escapeHtml(chapter.sourceHref)}" target="_blank" rel="noreferrer">Open original source ↗</a></div><div class="reader-progress-bar"><span id="reader-progress-fill"></span></div><div class="reader-topline"><span>Continuous notes</span><span id="reader-topic-position">1 <span class="muted">/ ${entries.length}</span></span><button class="reader-focus-toggle" id="focus-reading" type="button" aria-pressed="false">Focus reading</button></div></header>
        <div class="reader-notes">${noteCards}</div>
      </div>
    </div>`;
  state.lastStudy = { chapterId, entryId: initialEntry.id, time: Date.now() };
  persist();
  bindReaderActions();
  updateReaderScrollProgress();
  if (entryId) {
    requestAnimationFrame(() => document.getElementById(entryId)?.scrollIntoView({ block: "start" }));
  }
}

function updateReaderScrollProgress() {
  if (currentView !== "chapters" || !currentChapterId) return;
  const cards = [...root.querySelectorAll(".note-entry")];
  if (!cards.length) return;
  const threshold = Math.min(180, window.innerHeight * 0.32);
  let visible = cards[0];
  for (const card of cards) {
    if (card.getBoundingClientRect().top <= threshold) visible = card;
    else break;
  }
  const entryId = visible.dataset.noteEntry;
  if (entryId !== currentEntryId) {
    currentEntryId = entryId;
    root.querySelectorAll(".reader-link").forEach((link) => link.classList.toggle("selected", link.dataset.readerEntry === entryId));
    const entryIndex = findChapter(currentChapterId).entries.findIndex((entry) => entry.id === entryId);
    const position = root.querySelector("#reader-topic-position");
    if (position) position.innerHTML = `${entryIndex + 1} <span class="muted">/ ${cards.length}</span>`;
    state.lastStudy = { chapterId: currentChapterId, entryId, time: Date.now() };
    persist();
  }
  const pageLength = document.documentElement.scrollHeight - window.innerHeight;
  const percent = pageLength > 0 ? Math.min(100, Math.max(0, window.scrollY / pageLength * 100)) : 0;
  const fill = root.querySelector("#reader-progress-fill");
  if (fill) fill.style.width = `${percent}%`;
}

function renderMcqs() {
  updateNav("mcqs");
  const textbookUnits = [...new Set(data.textbookMcqs.map((question) => question.unitNumber))];
  const unitCards = textbookUnits.map((unitNumber) => {
    const questions = data.textbookMcqs.filter((question) => question.unitNumber === unitNumber);
    const first = questions[0];
    const saved = questions.filter((question) => state.bookmarks.includes(question.id)).length;
    return `<article class="chapter-mcq-card">
      <div class="chapter-mcq-card-top"><span class="chapter-number">UNIT ${String(unitNumber).padStart(2, "0")}</span><span class="card-progress">${questions.length} MCQs</span></div>
      <h2>${escapeHtml(first.category.replace(/^Unit \\d+:\\s*/, ""))}</h2>
      <p class="chapter-mcq-source">${saved ? `${saved} saved` : "Ready to practice"} · Answers included</p>
      <div class="chapter-mcq-card-bottom"><span>${questions.length} questions</span><button class="button button-secondary" data-book-mcq-practice="${first.unitId}">Practice unit <span>→</span></button></div>
    </article>`;
  }).join("");
  const physicsUnitCards = physicsChapters().map((chapter) => {
    const questions = chapter.questions.filter(isPhysicsTextbookMcq);
    return `<article class="chapter-mcq-card">
      <div class="chapter-mcq-card-top"><span class="chapter-number">UNIT ${String(chapter.unit).padStart(2, "0")}</span><span class="card-progress">${questions.length} MCQs</span></div>
      <h2>${escapeHtml(chapter.title)}</h2>
      <p class="chapter-mcq-source">Textbook exercise only · Answers included</p>
      <div class="chapter-mcq-card-bottom"><span>${questions.length} questions</span><button class="button button-secondary" data-physics-mcq-practice="${chapter.id}">Practice unit <span>→</span></button></div>
    </article>`;
  }).join("");
  root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">CHAPTER-WISE PRACTICE</p><h1>Chapter MCQs</h1><p class="muted">Computer Science and Physics textbook MCQs only, with answers and instant feedback.</p></div><span class="date-stamp">${data.textbookMcqs.length + physicsTextbookMcqs().length} MCQs <span>·</span> ${textbookUnits.length + physicsChapters().length} UNITS</span></div>
    <section class="quick-revision-card"><div class="quick-revision-copy"><span class="quick-revision-icon">↻</span><div><p class="eyebrow">FAST RECAP · COMPUTER SCIENCE</p><h2>Quick Revision</h2><p>Run through all 60 MCQs in one practice session to refresh the six units.</p></div></div><button class="button button-primary" id="quick-revision-start">Start quick revision <span>→</span></button></section>
    <section class="chapter-mcq-section"><div class="chapter-mcq-intro"><div><p class="eyebrow">COMPUTER SCIENCE · UNITS 1–6</p><h2>Choose a unit</h2><p>Pick a unit to start practicing. Your question progress is clearly shown while you practice.</p></div><span class="chapter-mcq-total">${data.textbookMcqs.length}<small>MCQs</small></span></div><div class="chapter-mcq-grid">${unitCards || '<div class="empty-state">No MCQs are available yet.</div>'}</div></section>
    <section class="chapter-mcq-section" style="margin-top:24px"><div class="chapter-mcq-intro"><div><p class="eyebrow">PHYSICS · UNITS 15–28</p><h2>Choose a physics unit</h2><p>Only textbook exercise MCQs are shown here.</p></div><span class="chapter-mcq-total">${physicsTextbookMcqs().length}<small>MCQs</small></span></div><div class="chapter-mcq-grid">${physicsUnitCards || '<div class="empty-state">No Physics MCQs are available yet.</div>'}</div></section>`;
  root.querySelectorAll("[data-physics-mcq-practice]").forEach((button) => button.addEventListener("click", () => {
    startPractice("all", null, "physics-book", button.dataset.physicsMcqPractice);
  }));
  root.querySelector("#quick-revision-start")?.addEventListener("click", () => startPractice("all", null, "book"));
  root.querySelectorAll("[data-book-mcq-practice]").forEach((button) => button.addEventListener("click", () => {
    startPractice("all", null, "book", button.dataset.bookMcqPractice);
  }));
}
function renderAptitude() {
  updateNav("aptitude");
  const categories = [...new Set(data.aptitudeMcqs.map((question) => question.category))];
  const physicsCards = physicsChapters().map((chapter) => {
    const questions = chapter.questions.filter((question) => !isPhysicsTextbookMcq(question));
    return `
    <article class="aptitude-category-card">
      <div class="library-card-head"><span class="chapter-number">UNIT ${chapter.unit}</span><span class="card-progress">${questions.length} MCQs</span></div>
      <h2>${escapeHtml(chapter.title)}</h2>
      <p class="muted">Physics aptitude questions for this unit.</p>
      <div class="aptitude-card-actions"><button class="button button-secondary" data-aptitude-physics-chapter="${chapter.id}">Practice unit</button>${chapter.unit === 22 ? '<button class="button button-secondary" data-open-electronics-formulas>Formula sheet</button>' : ""}</div>
    </article>`;
  }).join("");
  const cards = categories.map((category) => {
    const questions = data.aptitudeMcqs.filter((question) => question.category === category);
    const isMixed = category === "Mixed Test";
    return `<article class="aptitude-category-card">
      <div class="library-card-head"><span class="chapter-number">${isMixed ? "FULL LENGTH" : escapeHtml(category.split(":")[0].toUpperCase())}</span><span class="card-progress">${questions.length} MCQs</span></div>
      <h2>${escapeHtml(category.replace(/^Unit \d+:\s*/, ""))}</h2><p class="muted">${isMixed ? "A 40-question mixed test covering Units 1–6." : "Class 12 entry-test questions from this unit."}</p>
      <div class="aptitude-card-actions"><button class="button button-secondary" data-aptitude-practice="${escapeHtml(category)}">Practice</button><button class="text-button" data-aptitude-test="${escapeHtml(category)}">Timed test →</button></div>
    </article>`;
  }).join("");
  root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">CLASS 12 ENTRY TEST</p><h1>Aptitude preparation</h1><p class="muted">Choose Computer Science or Physics. Computer Science has unit practice and timed tests; Physics has practice by unit.</p></div></div>
    <div class="section-heading aptitude-heading"><div><p class="eyebrow">COMPUTER SCIENCE · PRACTICE &amp; TESTS</p><h2>Computer Science by unit</h2><p class="muted">${data.aptitudeMcqs.length} questions · practice a unit or take a timed test</p></div><div class="aptitude-controls"><label class="aptitude-duration-label" for="aptitude-duration">Timed test length<select id="aptitude-duration" class="select-control"><option value="20">20 minutes</option><option value="40" selected>40 minutes</option><option value="60">60 minutes</option></select></label><button class="button button-primary" data-aptitude-practice="all">Practice all ${data.aptitudeMcqs.length} <span>→</span></button></div></div>
    <div class="aptitude-category-grid">${cards}</div>
    <section class="aptitude-physics-section">
      <div class="section-heading"><div><p class="eyebrow">PHYSICS · PRACTICE</p><h2>Physics by unit</h2><p class="muted">${physicsAptitudeMcqs().length} questions across ${physicsChapters().length} units · untimed practice</p></div><button class="button button-primary" data-aptitude-physics-all>Practice all Physics →</button></div>
      <div class="aptitude-category-grid">${physicsCards || '<div class="empty-state">No Physics chapters are available yet.</div>'}</div>
    </section>
    <section class="aptitude-review"><div class="section-heading"><div><p class="eyebrow">COMPUTER SCIENCE · REVIEW</p><h2>Incorrect, bookmarked &amp; unanswered</h2><p class="muted">These review counts apply to Computer Science aptitude questions.</p></div></div><div class="mode-grid">
      <button class="mode-card" data-aptitude-review="incorrect"><span>01</span><strong>Incorrect</strong><small>Retry questions answered incorrectly.</small><b>${incorrectQuestionIds("aptitude").length} to review →</b></button>
      <button class="mode-card" data-aptitude-review="bookmarked"><span>02</span><strong>Bookmarked</strong><small>Return to saved entry-test questions.</small><b>${bookmarkMcqCount("aptitude")} saved →</b></button>
      <button class="mode-card" data-aptitude-review="unanswered"><span>03</span><strong>Unanswered</strong><small>Try questions with no recorded attempt.</small><b>${unansweredQuestionCount("aptitude")} to try →</b></button>
    </div></section>`;
  root.insertAdjacentHTML("beforeend", "<dialog class=\"formula-dialog\" id=\"electronics-formula-dialog\" aria-labelledby=\"electronics-formula-title\">\n  <div class=\"formula-dialog-head\"><div><p class=\"eyebrow\">CLASS 12 PHYSICS · UNIT 22</p><h2 id=\"electronics-formula-title\">Electronics formula sheet</h2><p class=\"muted\">Numerical formulas for NED BSCS admission-test revision.</p></div><button class=\"formula-dialog-close\" type=\"button\" data-close-formulas aria-label=\"Close formula sheet\">×</button></div>\n  <div class=\"formula-sheet-content\">\n    <section><h3>1. Basic electrical formulas</h3>\n      <div class=\"formula-row\"><strong>Ohm's law</strong><code>V = IR</code><small>V: voltage (V) · I: current (A) · R: resistance (Ω)</small></div>\n      <div class=\"formula-row\"><strong>Electrical power</strong><code>P = VI = I²R = V²/R</code><small>P: power (W)</small></div>\n      <div class=\"formula-row\"><strong>Diode static resistance</strong><code>R = V/I</code><small>Resistance at a stated operating point.</small></div>\n      <div class=\"formula-row\"><strong>Conductivity and resistivity</strong><code>ρ = 1/σ</code><small>σ: conductivity · ρ: resistivity. Advanced carrier relation: σ = q(nμₙ + pμₚ).</small></div>\n    </section>\n    <section><h3>2. Rectifiers</h3>\n      <div class=\"formula-row\"><strong>Half-wave average output</strong><code>VDC = Vm/π&nbsp; · &nbsp;IDC = Im/π</code><small>Output frequency: fout = fin.</small></div>\n      <div class=\"formula-row\"><strong>Full-wave average output</strong><code>VDC = 2Vm/π&nbsp; · &nbsp;IDC = 2Im/π</code><small>Output frequency: fout = 2fin.</small></div>\n      <p class=\"formula-note\">Ideal sinusoidal-input formulas. Vm and Im are peak values; π ≈ 3.1416.</p>\n    </section>\n    <section><h3>3. Light and solar cells</h3>\n      <div class=\"formula-row\"><strong>Photon energy</strong><code>E = hf</code><small>h = 6.626 × 10⁻³⁴ J·s · f in hertz · E in joules.</small></div>\n      <div class=\"formula-row\"><strong>Wave relation</strong><code>c = fλ&nbsp; ⇒ &nbsp;E = hc/λ</code><small>c = 3.00 × 10⁸ m/s · λ in metres.</small></div>\n      <div class=\"formula-row\"><strong>Solar-cell output power</strong><code>P = VI</code><small>Electrical power delivered to the connected load.</small></div>\n    </section>\n    <section><h3>4. Bipolar junction transistor (BJT)</h3>\n      <div class=\"formula-row\"><strong>Current relation</strong><code>IE = IB + IC</code><small>Emitter current = base current + collector current.</small></div>\n      <div class=\"formula-row\"><strong>Common-base current gain</strong><code>α = IC/IE&nbsp; ⇒ &nbsp;IC = αIE</code></div>\n      <div class=\"formula-row\"><strong>Common-emitter current gain</strong><code>β = IC/IB&nbsp; ⇒ &nbsp;IC = βIB</code></div>\n      <div class=\"formula-row\"><strong>Alpha-beta relationships</strong><code>β = α/(1 − α)&nbsp; · &nbsp;α = β/(1 + β)</code></div>\n      <div class=\"formula-row\"><strong>Emitter current</strong><code>IE = (β + 1)IB</code></div>\n    </section>\n    <section><h3>5. Operational amplifier (Op-Amp)</h3>\n      <div class=\"formula-row\"><strong>Open-loop differential output</strong><code>Vout = A(V₊ − V₋)</code><small>Actual output is limited by the supply rails.</small></div>\n      <div class=\"formula-row\"><strong>Inverting amplifier gain</strong><code>Av = −Rf/Rin</code><small>Vout = −(Rf/Rin)Vin · output is inverted (180° phase shift).</small></div>\n      <div class=\"formula-row\"><strong>Non-inverting amplifier gain</strong><code>Av = 1 + Rf/R₁</code><small>Vout = (1 + Rf/R₁)Vin · output is in phase.</small></div>\n      <div class=\"formula-row\"><strong>Virtual earth</strong><code>V₊ = V₋ ≈ 0 V</code><small>Only when the non-inverting input is grounded and the Op-Amp operates linearly with negative feedback.</small></div>\n    </section>\n    <section><h3>6. Constants and unit conversions</h3>\n      <div class=\"formula-constants\"><span>Electronic charge: <b>q = 1.6 × 10⁻¹⁹ C</b></span><span>Planck constant: <b>h = 6.626 × 10⁻³⁴ J·s</b></span><span>Speed of light: <b>c = 3.00 × 10⁸ m/s</b></span><span>1 mA = <b>10⁻³ A</b></span><span>1 μA = <b>10⁻⁶ A</b></span><span>1 kΩ = <b>10³ Ω</b></span><span>1 MΩ = <b>10⁶ Ω</b></span><span>1 nm = <b>10⁻⁹ m</b></span></div>\n    </section>\n    <p class=\"formula-note\">Numerical tip: convert all quantities to compatible units before substituting. Rectifier averages assume ideal diodes; real circuits have diode voltage drops.</p>\n  </div>\n  <div class=\"formula-dialog-footer\"><span>Electronics · Unit 22</span><button class=\"button button-secondary\" type=\"button\" data-close-formulas>Close</button></div>\n</dialog>");
  const formulaDialog = root.querySelector("#electronics-formula-dialog");
  root.querySelector("[data-open-electronics-formulas]")?.addEventListener("click", () => formulaDialog?.showModal());
  formulaDialog?.querySelectorAll("[data-close-formulas]").forEach((button) => button.addEventListener("click", () => formulaDialog.close()));
  formulaDialog?.addEventListener("click", (event) => {
    if (event.target === formulaDialog) formulaDialog.close();
  });
  document.querySelectorAll("[data-aptitude-practice]").forEach((button) => button.addEventListener("click", () => {
    startPractice("all", null, "aptitude", button.dataset.aptitudePractice === "all" ? null : button.dataset.aptitudePractice);
  }));
  root.querySelector("[data-aptitude-physics-all]")?.addEventListener("click", () => startPractice("all", null, "physics-aptitude"));
  root.querySelectorAll("[data-aptitude-physics-chapter]").forEach((button) => button.addEventListener("click", () => {
    startPractice("all", null, "physics-aptitude", button.dataset.aptitudePhysicsChapter);
  }));
  document.querySelectorAll("[data-aptitude-test]").forEach((button) => button.addEventListener("click", () => {
    startTest("aptitude", button.dataset.aptitudeTest, Number(document.querySelector("#aptitude-duration").value));
  }));
  document.querySelectorAll("[data-aptitude-review]").forEach((button) => button.addEventListener("click", () => {
    startPractice(button.dataset.aptitudeReview, null, "aptitude");
  }));
}

function englishModule(id) {
  return data.english?.modules.find((module) => module.id === id);
}

function englishTopicProgressId(moduleId, topicId) {
  return `${moduleId}:${topicId}`;
}

function englishModuleQuestions(moduleId) {
  return englishMcqs().filter((question) => question.moduleId === moduleId);
}

function englishQuestionStats() {
  const ids = new Set(englishMcqs().map((question) => question.id));
  const attempts = state.attempts.filter((attempt) => ids.has(attempt.questionId));
  const correct = attempts.filter((attempt) => attempt.correct === true).length;
  return {
    attempts,
    correct,
    accuracy: attempts.length ? Math.round(correct / attempts.length * 100) : null
  };
}

function englishOverallProgress() {
  const progress = state.english;
  const learned = new Set(progress.learnedWords).size;
  const totalWords = data.english.words.length + data.english.vocabularySet2.words.length;
  const topics = data.english.topicCount;
  const completedTopics = new Set(progress.completedTopics).size;
  const readChapters = new Set(progress.storyChapters).size;
  const totalStoryChapters = data.english.stories.reduce((count, story) => count + story.chapters.length, 0);
  return Math.round((learned / totalWords * 50) + (completedTopics / topics * 30) + (readChapters / totalStoryChapters * 20));
}

function englishWeakTopics() {
  const questions = new Map(englishMcqs().map((question) => [question.id, question]));
  const latest = new Map();
  for (const attempt of state.attempts) {
    if (questions.has(attempt.questionId)) latest.set(attempt.questionId, attempt);
  }
  const topics = new Map();
  for (const [questionId, attempt] of latest) {
    const question = questions.get(questionId);
    const result = topics.get(question.topicId) || {
      moduleId: question.moduleId,
      moduleTitle: question.moduleTitle,
      topicId: question.topicId,
      topicTitle: question.topicTitle,
      total: 0,
      correct: 0
    };
    result.total += 1;
    if (attempt.correct) result.correct += 1;
    topics.set(question.topicId, result);
  }
  return [...topics.values()]
    .filter((topic) => topic.total && topic.correct / topic.total < 0.7)
    .sort((left, right) => left.correct / left.total - right.correct / right.total)
    .slice(0, 4);
}

function renderEnglish() {
  englishScreen = "dashboard";
  englishModuleId = null;
  updateNav("english");
  const progress = englishOverallProgress();
  const questions = englishQuestionStats();
  const englishTests = [...state.tests].filter((test) => test.pool === "english").slice(-3).reverse();
  const weakTopics = englishWeakTopics();
  const last = state.english.lastLearning;
  const continueLabel = last?.screen === "vocabulary"
    ? `Continue with ${(last.setId === "set-2" ? data.english.vocabularySet2.words : data.english.words)[last.wordIndex]?.word || "vocabulary"}`
    : last?.screen === "story"
      ? `Continue ${last.storyId === "story-2" ? "Story 2 · " : ""}Chapter ${Number(last.chapterIndex || 0) + 1}`
      : last?.moduleId
        ? `Continue ${englishModule(last.moduleId)?.title || "English"}`
        : "Start with Vocabulary";
  const modules = data.english.modules.map((module, index) => {
    const complete = module.topics.filter((topic) =>
      state.english.completedTopics.includes(englishTopicProgressId(module.id, topic.id))).length;
    return `<button class="english-module-row" data-english-module="${module.id}">
      <span class="english-module-number">${String(index + 1).padStart(2, "0")}</span>
      <span><strong>${escapeHtml(module.title)}</strong><small>${escapeHtml(module.description)}</small></span>
      <span class="english-module-meta">${complete}/${module.topics.length} topics <span aria-hidden="true">→</span></span>
    </button>`;
  }).join("");
  root.innerHTML = `<div class="page-heading english-heading"><div><p class="eyebrow">NED UNIVERSITY ENTRY TEST 2027</p><h1>English Aptitude</h1><p class="muted">Learn words, read them in context, practise by topic, and take timed tests.</p></div><span class="date-stamp">ENGLISH · 6 MODULES</span></div>
    <section class="english-hero" style="background:#151716!important;color:#f1f2ef!important;border-color:#292d2a">
      <div><p class="eyebrow">YOUR NEXT STEP</p><h2>${escapeHtml(continueLabel)}</h2><p>Pick up your vocabulary lesson, story, or module where you left off.</p><button class="button button-primary" id="english-continue">${last?.screen === "vocabulary" ? "Continue learning" : last?.screen === "story" ? "Continue reading" : last?.moduleId ? "Continue module" : "Learn vocabulary"} <span>→</span></button></div>
      <div class="english-hero-progress"><span class="english-ring" style="--progress:${progress}%"><strong>${progress}%</strong></span><small>overall progress</small></div>
    </section>
    <section class="english-stats">
      <article><span>Vocabulary learned</span><strong>${new Set(state.english.learnedWords).size}<small> / ${data.english.words.length + data.english.vocabularySet2.words.length}</small></strong></article>
      <article><span>Topics completed</span><strong>${new Set(state.english.completedTopics).size}<small> / ${data.english.topicCount}</small></strong></article>
      <article><span>Questions attempted</span><strong>${questions.attempts.length}</strong></article>
      <article><span>Accuracy</span><strong>${questions.accuracy === null ? "—" : `${questions.accuracy}%`}</strong></article>
    </section>
    <section class="english-path">
      <div class="section-heading"><div><p class="eyebrow">THE VOCABULARY PATH</p><h2>Learn → read → practise → revise</h2></div></div>
      <div class="english-path-links">
        <button data-english-vocabulary><span>01</span><strong>Learn words</strong><small>Choose Set 1 (120 words) or Set 2 (30 words)</small></button>
        <button data-english-story><span>02</span><strong>Read a story</strong><small>Read the matching story for either vocabulary set</small></button>
        <button data-english-comprehension><span>03</span><strong>Check understanding</strong><small>Practise the comprehension questions for each story</small></button>
        <button data-english-revision><span>04</span><strong>Revise</strong><small>Recall words from either set and review missed words</small></button>
      </div>
    </section>
    <section class="english-modules-section">
      <div class="section-heading"><div><p class="eyebrow">STUDY LIBRARY</p><h2>English modules</h2></div><button class="text-button" data-english-mixed>Start mixed practice →</button></div>
      <div class="english-module-list">${modules}</div>
    </section>
    <section class="english-dashboard-bottom">
      <div class="english-panel"><div class="section-heading"><div><p class="eyebrow">TIMED PRACTICE</p><h2>English mock test</h2></div></div><p class="muted">A mixed, timed test drawing from vocabulary, grammar, reading, and usage.</p><label class="field-label" for="english-mock-duration">Time limit</label><select id="english-mock-duration" class="select-control"><option value="20">20 minutes</option><option value="30" selected>30 minutes</option><option value="45">45 minutes</option></select><button class="button button-primary" id="english-mock-start">Start mixed mock →</button></div>
      <div class="english-panel"><div class="section-heading"><div><p class="eyebrow">RECENT RESULTS</p><h2>Test history</h2></div></div>${englishTests.length ? englishTests.map((test) => `<div class="history-row"><div><strong>${test.score}/${test.total}</strong><small>${escapeHtml(test.title)} · ${new Date(test.date).toLocaleDateString()}</small></div><span class="history-percent">${Math.round(test.score / test.total * 100)}%</span></div>`).join("") : '<p class="muted history-empty">Completed English tests will appear here.</p>'}</div>
    </section>
    <section class="english-panel english-weak-panel"><div class="section-heading"><div><p class="eyebrow">FOCUS YOUR REVISION</p><h2>Weak topics</h2></div><button class="text-button" data-english-revision="incorrect">Review missed words →</button></div>${weakTopics.length ? `<div class="english-weak-list">${weakTopics.map((topic) => `<button data-english-topic-practice="${topic.moduleId}" data-english-topic="${topic.topicId}"><span><strong>${escapeHtml(topic.topicTitle)}</strong><small>${escapeHtml(topic.moduleTitle)} · ${topic.correct}/${topic.total} correct</small></span><b>${Math.round(topic.correct / topic.total * 100)}%</b></button>`).join("")}</div>` : '<p class="muted">Topics with lower accuracy will appear here after you practise.</p>'}</section>`;
  root.querySelector("#english-continue").addEventListener("click", () => {
    if (last?.screen === "vocabulary") renderEnglishVocabulary(last.wordIndex || 0, last.setId || "set-1");
    else if (last?.screen === "story") renderEnglishStory(last.chapterIndex || 0, last.storyId || "story-1");
    else if (last?.moduleId) renderEnglishModule(last.moduleId);
    else renderEnglishVocabularySets();
  });
  root.querySelectorAll("[data-english-module]").forEach((button) =>
    button.addEventListener("click", () => renderEnglishModule(button.dataset.englishModule)));
  root.querySelector("[data-english-vocabulary]").addEventListener("click", renderEnglishVocabularySets);
  root.querySelector("[data-english-story]").addEventListener("click", renderEnglishStories);
  root.querySelector("[data-english-comprehension]").addEventListener("click", renderEnglishStories);
  root.querySelectorAll("[data-english-revision]").forEach((button) => button.addEventListener("click", () =>
    button.dataset.englishRevision === "incorrect" ? renderEnglishRevision("incorrect") : renderEnglishRevisionSets()));
  root.querySelector("[data-english-mixed]").addEventListener("click", startEnglishMixedPractice);
  root.querySelector("#english-mock-start").addEventListener("click", () =>
    startTest("english", null, Number(root.querySelector("#english-mock-duration").value)));
  root.querySelectorAll("[data-english-topic-practice]").forEach((button) =>
    button.addEventListener("click", () => startEnglishTopicPractice(button.dataset.englishTopicPractice, button.dataset.englishTopic)));
}

function renderEnglishModule(moduleId) {
  const module = englishModule(moduleId);
  if (!module) return renderEnglish();
  englishScreen = "module";
  englishModuleId = module.id;
  updateNav("english");
  state.english.lastLearning = { screen: "module", moduleId: module.id };
  persist();
  const topics = module.topics.map((topic, index) => {
    const progressId = englishTopicProgressId(module.id, topic.id);
    const complete = state.english.completedTopics.includes(progressId);
    const category = `English: ${module.title} / ${topic.title}`;
    const count = englishMcqs().filter((question) => question.category === category).length;
    const revisionGuide = topic.id === "prepositions" && module.id === "grammar"
      ? '<button class="button button-secondary english-revision-link" data-open-preposition-guide>Open full revision page →</button>'
      : topic.id === "active-passive" && module.id === "english-usage"
        ? '<button class="button button-secondary english-revision-link" data-open-active-passive-guide>Open full revision page →</button>'
        : "";
    return `<article class="english-topic-card ${complete ? "is-complete" : ""}">
      <div class="english-topic-top"><span class="english-topic-number">${String(index + 1).padStart(2, "0")}</span><button class="english-topic-complete ${complete ? "is-complete" : ""}" data-english-complete="${escapeHtml(progressId)}">${complete ? "✓ Completed" : "Mark complete"}</button></div>
      <h3>${escapeTitleHtml(topic.title)}</h3><p>${escapeHtml(topic.lesson)}</p>
      ${revisionGuide}
      <div class="english-topic-actions"><span>${count} questions</span><button class="button button-secondary" data-english-topic-practice="${module.id}" data-english-topic="${topic.id}">Topic practice →</button></div>
    </article>`;
  }).join("");
  const moduleQuestions = englishModuleQuestions(module.id).length;
  const passage = module.passage ? `<section class="english-passage"><p class="eyebrow">${escapeHtml(module.passage.source)}</p><h2>${escapeTitleHtml(module.passage.title)}</h2>${module.passage.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</section>` : "";
  const isVocabulary = module.id === "vocabulary";
  const completedTopicCount = module.topics.filter((topic) =>
    state.english.completedTopics.includes(englishTopicProgressId(module.id, topic.id))).length;
  root.innerHTML = `<div class="page-heading english-heading"><div><button class="back-link" data-english-home>← English Aptitude</button><p class="eyebrow">${escapeHtml(cleanTitle(module.title).toUpperCase())} · NED 2027</p><h1>${escapeTitleHtml(module.title)}</h1><p class="muted">${escapeHtml(module.description)}</p></div></div>
    ${isVocabulary ? `<section class="english-vocab-tools"><button data-english-vocabulary><strong>Open Set 1 · 120 words</strong><small>Learn the original collection →</small></button><button data-english-set2-vocabulary><strong>Open Set 2 · 30 words</strong><small>Learn the new words and follow their three-chapter story →</small></button><button data-english-story><strong>Choose a vocabulary story</strong><small>Read a story with its comprehension questions →</small></button><button data-english-revision><strong>Start Set 1 revision</strong><small>Recall meanings, practise pairs, and review misses →</small></button><button data-english-set2-revision><strong>Revise Set 2</strong><small>Recall the 30 new words →</small></button></section>` : ""}
    ${passage}
    <section class="english-module-summary"><div><span>TOPICS</span><strong>${module.topics.length}</strong></div><div><span>QUESTIONS</span><strong>${moduleQuestions}</strong></div><div><span>COMPLETED</span><strong>${module.topics.length ? Math.round(completedTopicCount / module.topics.length * 100) : 0}%</strong></div><button class="button button-primary" data-english-module-test="${module.id}">Take ${escapeHtml(module.title)} test · up to 20 Q</button></section>
    <div class="english-topic-grid">${topics}</div>`;
  root.querySelector("[data-english-home]").addEventListener("click", renderEnglish);
  root.querySelectorAll("[data-english-complete]").forEach((button) => button.addEventListener("click", () => {
    const id = button.dataset.englishComplete;
    const completed = state.english.completedTopics.includes(id);
    state.english.completedTopics = completed
      ? state.english.completedTopics.filter((topicId) => topicId !== id)
      : [...state.english.completedTopics, id];
    persist();
    renderEnglishModule(module.id);
  }));
  root.querySelectorAll("[data-english-topic-practice]").forEach((button) => button.addEventListener("click", () =>
    startEnglishTopicPractice(button.dataset.englishTopicPractice, button.dataset.englishTopic)));
  root.querySelector("[data-open-preposition-guide]")?.addEventListener("click", renderEnglishPrepositionGuide);
  root.querySelector("[data-open-active-passive-guide]")?.addEventListener("click", renderEnglishActivePassiveGuide);
  root.querySelector("[data-english-module-test]").addEventListener("click", () =>
    startTest("english", module.id, 20));
  root.querySelector("[data-english-vocabulary]")?.addEventListener("click", () => renderEnglishVocabulary(0));
  root.querySelector("[data-english-set2-vocabulary]")?.addEventListener("click", () => renderEnglishVocabulary(0, "set-2"));
  root.querySelector("[data-english-story]")?.addEventListener("click", renderEnglishStories);
  root.querySelectorAll("[data-english-revision]").forEach((button) => button.addEventListener("click", () => renderEnglishRevision("random")));
  root.querySelector("[data-english-set2-revision]")?.addEventListener("click", () => renderEnglishRevision("random", null, false, "set-2"));
}

function renderEnglishPrepositionGuide() {
  englishScreen = "preposition-guide";
  englishModuleId = "grammar";
  updateNav("english");
  state.english.lastLearning = { screen: "module", moduleId: "grammar" };
  persist();
  root.innerHTML = `<div class="page-heading english-heading"><div><button class="back-link" data-preposition-guide-back>← Grammar topics</button><p class="eyebrow">NED ADMISSION TEST 2027 · REVISION</p><h1>Preposition Cheat Sheet</h1><p class="muted">Review the rules, fixed combinations, phrasal verbs, and common exam traps.</p></div></div>
    <article class="english-passage rich-content english-preposition-sheet">${data.english.prepositionGuideHtml}</article>`;
  root.querySelector("[data-preposition-guide-back]").addEventListener("click", () => renderEnglishModule("grammar"));
}

function renderEnglishActivePassiveGuide() {
  englishScreen = "active-passive-guide";
  englishModuleId = "english-usage";
  updateNav("english");
  state.english.lastLearning = { screen: "module", moduleId: "english-usage" };
  persist();
  root.innerHTML = `<div class="page-heading english-heading"><div><button class="back-link" data-active-passive-guide-back>← English Usage topics</button><p class="eyebrow">NED ADMISSION TEST 2027 · REVISION</p><h1>Active and Passive Voice</h1><p class="muted">Review conversion structures, tense forms, reporting verbs, exceptions, and the answer key.</p></div></div>
    <article class="english-passage rich-content english-preposition-sheet english-active-passive-sheet">${data.english.activePassiveGuideHtml}</article>`;
  root.querySelector("[data-active-passive-guide-back]").addEventListener("click", () => renderEnglishModule("english-usage"));
}

function renderEnglishVocabularySets(action = "learn") {
  englishScreen = action === "revise" ? "revision-sets" : "vocabulary-sets";
  updateNav("english");
  const actionTitle = action === "revise" ? "Choose words to revise" : "Choose a vocabulary set";
  const actionLabel = action === "revise" ? "Revise" : "Learn";
  const setCards = [
    { id: "set-1", title: "Vocabulary Set 1", count: data.english.words.length, description: "The original 120-word collection and its seven-chapter story." },
    { id: "set-2", title: data.english.vocabularySet2.title, count: data.english.vocabularySet2.words.length, description: data.english.vocabularySet2.description }
  ].map((set, index) => `<article class="english-panel"><p class="eyebrow">SET ${index + 1} · ${set.count} WORDS</p><h2>${escapeHtml(set.title)}</h2><p class="muted">${escapeHtml(set.description)}</p><button class="button button-primary" data-open-vocabulary-set="${set.id}">${actionLabel} Set ${index + 1} →</button></article>`).join("");
  root.innerHTML = `<div class="page-heading english-heading"><div><p class="eyebrow">VOCABULARY PATH</p><h1>${actionTitle}</h1><p class="muted">Each set has its own words, story, and comprehension practice.</p></div></div><div class="english-module-list">${setCards}</div>`;
  root.querySelectorAll("[data-open-vocabulary-set]").forEach((button) => button.addEventListener("click", () => {
    const setId = button.dataset.openVocabularySet;
    if (action === "revise") renderEnglishRevision("random", null, false, setId);
    else renderEnglishVocabulary(0, setId);
  }));
}

function englishVocabularySet(setId) {
  return setId === "set-2" ? data.english.vocabularySet2 : {
    id: "set-1",
    title: "Vocabulary Set 1",
    words: data.english.words,
    chapters: [
      { number: 1, title: "High-priority · 1–25", start: 0, end: 25 },
      { number: 2, title: "Synonyms & antonyms · 26–50", start: 25, end: 50 },
      { number: 3, title: "Advanced · 51–75", start: 50, end: 75 },
      { number: 4, title: "Frequently useful · 76–100", start: 75, end: 100 },
      { number: 5, title: "Additional · 101–120", start: 100, end: 120 }
    ]
  };
}

function startEnglishSetComprehension(setId) {
  if (setId === "set-2") {
    startPractice("all", null, "english", "English: Vocabulary / Vocabulary comprehension · Set 2");
    return;
  }
  startEnglishTopicPractice("vocabulary", "vocabulary-comprehension");
}

function renderEnglishVocabulary(wordIndex, setId = "set-1") {
  const set = englishVocabularySet(setId);
  const words = set.words;
  const totalWords = words.length;
  englishScreen = "vocabulary";
  englishWordIndex = Math.max(0, Math.min(Number(wordIndex) || 0, words.length - 1));
  const word = words[englishWordIndex];
  let wordOffset = 0;
  const sections = set.chapters.map((chapter) => {
    const start = chapter.start ?? wordOffset;
    const end = chapter.end ?? start + chapter.words.length;
    wordOffset = end;
    return { title: chapter.title, start, end };
  });
  const storyId = setId === "set-2" ? "story-2" : "story-1";
  const wordLinks = sections.map((section) => `<div class="english-word-group"><strong>${escapeHtml(section.title)}</strong>${words.slice(section.start, section.end).map((item, index) => {
    const actualIndex = section.start + index;
    return `<button class="english-word-link ${actualIndex === englishWordIndex ? "selected" : ""} ${state.english.learnedWords.includes(item.id) ? "is-learned" : ""}" data-english-word-index="${actualIndex}"><span>${String(item.number).padStart(3, "0")}</span>${escapeHtml(item.word)}${state.english.learnedWords.includes(item.id) ? "<b>✓</b>" : ""}</button>`;
  }).join("")}</div>`).join("");
  const wordCards = words.map((item, index) => {
    const learned = state.english.learnedWords.includes(item.id);
    return `<article class="english-word-lesson" id="english-word-${item.id}" data-word-card="${item.id}">
      <div class="english-word-meta"><span>WORD ${String(item.number).padStart(3, "0")} / ${totalWords}</span><span>${learned ? "LEARNED" : "READY TO LEARN"}</span></div>
      <h1>${escapeHtml(item.word)}</h1>
      <section><span class="eyebrow">SIMPLE MEANING</span><p class="english-word-meaning">${escapeHtml(item.meaning)}</p></section>
      <section><span class="eyebrow">MAKE THE CONNECTION</span><p>${escapeHtml(item.explanation)}</p></section>
      <div class="english-word-pair"><section><span class="eyebrow">SYNONYM</span><strong>${escapeHtml(item.synonym)}</strong></section><section><span class="eyebrow">ANTONYM</span><strong>${escapeHtml(item.antonym)}</strong></section></div>
      <section class="english-word-example"><span class="eyebrow">EXAMPLE · ${escapeHtml(item.exampleSource.toUpperCase())}</span><p>${escapeHtml(item.example)}</p></section>
      <div class="english-word-controls"><button class="button ${learned ? "button-complete" : "button-primary"}" data-toggle-word-learned="${item.id}">${learned ? "✓ Learned · mark for review" : "Mark word learned"}</button></div>
    </article>`;
  }).join("");
  root.innerHTML = `<div class="english-reader-actions"><button class="back-link" data-vocabulary-sets>← Vocabulary sets</button><div class="english-reader-links"><button class="text-button" data-english-story>Read ${setId === "set-2" ? "The Locked Library" : "story"} →</button><button class="text-button" data-english-revision>Revise words →</button></div></div>
    <div class="english-reader-layout"><aside class="english-word-sidebar"><div class="english-word-sidebar-head"><strong>${escapeHtml(set.title)}</strong><small>${words.filter((item) => state.english.learnedWords.includes(item.id)).length} / ${totalWords} learned</small></div>${wordLinks}</aside>
      <div class="english-word-scroll"><div class="english-word-scroll-head"><span>SCROLL THROUGH ALL ${totalWords} WORDS</span><button class="text-button" data-english-comprehension>Try comprehension questions →</button></div>${wordCards}</div>
    </div>`;
  state.english.lastLearning = { screen: "vocabulary", setId, wordIndex: englishWordIndex };
  persist();
  root.querySelector("[data-vocabulary-sets]").addEventListener("click", () => renderEnglishVocabularySets());
  root.querySelectorAll("[data-english-word-index]").forEach((button) => button.addEventListener("click", () => {
    const index = Number(button.dataset.englishWordIndex);
    const item = words[index];
    englishWordIndex = index;
    root.querySelectorAll(".english-word-link").forEach((link) => link.classList.toggle("selected", link === button));
    document.getElementById(`english-word-${item.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  root.querySelector("[data-english-story]").addEventListener("click", () => renderEnglishStory(0, storyId));
  root.querySelector("[data-english-revision]").addEventListener("click", () => renderEnglishRevision("random", null, false, setId));
  root.querySelector("[data-english-comprehension]").addEventListener("click", () => startEnglishSetComprehension(setId));
  root.querySelectorAll("[data-toggle-word-learned]").forEach((button) => button.addEventListener("click", () => {
    const id = button.dataset.toggleWordLearned;
    const learned = state.english.learnedWords.includes(id);
    state.english.learnedWords = learned
      ? state.english.learnedWords.filter((wordId) => wordId !== id)
      : [...state.english.learnedWords, id];
    persist();
    renderEnglishVocabulary(words.findIndex((item) => item.id === id), setId);
  }));
}

function highlightEnglishWords(text, vocabulary = data.english.words) {
  const words = [...vocabulary].sort((left, right) => right.word.length - left.word.length);
  const byLowerWord = new Map();
  for (const word of words) {
    if (!byLowerWord.has(word.word.toLowerCase())) byLowerWord.set(word.word.toLowerCase(), word);
  }
  const escapedWords = words.map((word) => word.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const expression = new RegExp(`\\b(${escapedWords.join("|")})\\b`, "gi");
  let html = "";
  let previous = 0;
  for (const match of text.matchAll(expression)) {
    const word = byLowerWord.get(match[0].toLowerCase());
    html += `${escapeHtml(text.slice(previous, match.index))}<button type="button" class="story-word" data-story-word="${word.id}" title="${escapeHtml(word.meaning)}">${escapeHtml(match[0])}</button>`;
    previous = match.index + match[0].length;
  }
  return html + escapeHtml(text.slice(previous));
}

function renderEnglishStories() {
  englishScreen = "story-picker";
  updateNav("english");
  const storyCards = data.english.stories.map((story, index) => {
    const readCount = story.chapters.filter((chapter) =>
      state.english.storyChapters.includes(story.id === "story-1" ? chapter.number : `${story.id}:${chapter.number}`)).length;
    const setSummary = story.id === "story-2" ? "30 new words · 3 chapters · 10 comprehension questions" : "120 source words · 7 chapters · 15 comprehension questions";
    return `<article class="english-panel"><p class="eyebrow">SET ${index + 1} · ${story.chapters.length} CHAPTERS</p><h2>${escapeHtml(story.title)}</h2><p class="muted">${escapeHtml(setSummary)} · ${readCount}/${story.chapters.length} chapters read.</p><button class="button button-primary" data-open-story="${story.id}">Read story →</button><button class="text-button" data-story-comprehension="${story.id}">Practise questions →</button><button class="text-button" data-story-vocabulary="${story.id}">Learn these words →</button><button class="text-button" data-story-revision="${story.id}">Revise these words →</button></article>`;
  }).join("");
  root.innerHTML = `<div class="page-heading english-heading"><div><p class="eyebrow">VOCABULARY IN CONTEXT</p><h1>Choose a set</h1><p class="muted">Each vocabulary set has its own story, comprehension practice, and revision cards.</p></div></div><div class="english-module-list">${storyCards}</div>`;
  root.querySelectorAll("[data-open-story]").forEach((button) =>
    button.addEventListener("click", () => renderEnglishStory(0, button.dataset.openStory)));
  root.querySelectorAll("[data-story-comprehension]").forEach((button) =>
    button.addEventListener("click", () => startEnglishSetComprehension(button.dataset.storyComprehension === "story-2" ? "set-2" : "set-1")));
  root.querySelectorAll("[data-story-vocabulary]").forEach((button) =>
    button.addEventListener("click", () => renderEnglishVocabulary(0, button.dataset.storyVocabulary === "story-2" ? "set-2" : "set-1")));
  root.querySelectorAll("[data-story-revision]").forEach((button) =>
    button.addEventListener("click", () => renderEnglishRevision("random", null, false, button.dataset.storyRevision === "story-2" ? "set-2" : "set-1")));
}

function renderEnglishStory(chapterIndex, storyId = "story-1") {
  englishScreen = "story";
  const story = data.english.stories.find((item) => item.id === storyId) || data.english.stories[0];
  englishStoryChapter = Math.max(0, Math.min(Number(chapterIndex) || 0, story.chapters.length - 1));
  state.english.lastLearning = { screen: "story", storyId: story.id, chapterIndex: englishStoryChapter };
  persist();
  const chapters = story.chapters.map((chapter) => {
    const progressId = story.id === "story-1" ? chapter.number : `${story.id}:${chapter.number}`;
    const completed = state.english.storyChapters.includes(progressId);
    return `<section class="english-story-chapter" id="english-story-${story.id}-chapter-${chapter.number}">
      <h2>Chapter ${chapter.number}: ${escapeTitleHtml(chapter.title)}</h2>
      <div class="english-story-prose">${chapter.paragraphs.map((paragraph) => `<p>${highlightEnglishWords(paragraph, story.words)}</p>`).join("")}</div>
      <footer class="english-story-footer"><button class="button ${completed ? "button-complete" : "button-secondary"}" data-story-chapter-read="${chapter.number}">${completed ? "✓ Chapter read" : "Mark chapter read"}</button></footer>
    </section>`;
  }).join("");
  const setId = story.id === "story-2" ? "set-2" : "set-1";
  root.innerHTML = `<div class="english-reader-actions"><button class="back-link" data-story-list>← All sets</button><div class="english-reader-links"><button class="text-button" data-english-vocabulary>Review words →</button><button class="text-button" data-english-comprehension>Practise questions →</button><button class="text-button" data-english-revision>Revise →</button></div></div>
    <article class="english-story-reader">
      <header class="english-story-header"><p class="eyebrow">STORY ${story.id === "story-1" ? "1" : "2"} · ${story.chapters.length} CHAPTERS</p><h1>${escapeTitleHtml(story.title)}</h1><p>${escapeHtml(story.instructions)}</p><p>Scroll to continue reading; each chapter appears below.</p></header>
      <div class="english-story-chapters">${chapters}</div>
      <p class="english-story-source">Story and comprehension material from ${escapeHtml(story.source)}.</p>
    </article>`;
  root.querySelector("[data-story-list]").addEventListener("click", renderEnglishStories);
  root.querySelector("[data-english-vocabulary]").addEventListener("click", () => renderEnglishVocabulary(0, setId));
  root.querySelector("[data-english-comprehension]").addEventListener("click", () => startEnglishSetComprehension(setId));
  root.querySelector("[data-english-revision]").addEventListener("click", () => renderEnglishRevision("random", null, false, setId));
  root.querySelectorAll("[data-story-word]").forEach((button) => button.addEventListener("click", () => {
    const word = story.words.find((item) => item.id === button.dataset.storyWord);
    const open = button.classList.toggle("meaning-open");
    button.setAttribute("aria-expanded", String(open));
    button.title = `${word.word}: ${word.meaning}`;
  }));
  root.querySelectorAll("[data-story-chapter-read]").forEach((button) => button.addEventListener("click", () => {
    const chapterNumber = Number(button.dataset.storyChapterRead);
    const progressId = story.id === "story-1" ? chapterNumber : `${story.id}:${chapterNumber}`;
    const completed = state.english.storyChapters.includes(progressId);
    state.english.storyChapters = completed
      ? state.english.storyChapters.filter((id) => id !== progressId)
      : [...state.english.storyChapters, progressId];
    button.classList.toggle("button-complete", !completed);
    button.classList.toggle("button-secondary", completed);
    button.textContent = completed ? "Mark chapter read" : "✓ Chapter read";
    persist();
  }));
  if (englishStoryChapter > 0) {
    requestAnimationFrame(() => root.querySelector(`#english-story-${story.id}-chapter-${englishStoryChapter + 1}`)?.scrollIntoView({ block: "start" }));
  }
}

function renderEnglishRevisionSets() {
  renderEnglishVocabularySets("revise");
}

function renderEnglishRevision(mode = "random", wordId = null, revealed = false, setId = "set-1") {
  englishScreen = "revision";
  const set = englishVocabularySet(setId);
  const words = set.words;
  const totalWords = words.length;
  const incorrectIds = new Set(state.english.wordAttempts.filter((attempt) => !attempt.correct).map((attempt) => attempt.wordId));
  const questionById = new Map(englishMcqs().map((question) => [question.id, question]));
  const wrongQuestions = incorrectQuestionIds("english").map((id) => questionById.get(id)).filter(Boolean);
  const questionWordIds = new Set(wrongQuestions.map((question) => question.wordId).filter(Boolean));
  const candidates = mode === "learned"
    ? words.filter((word) => state.english.learnedWords.includes(word.id))
    : mode === "incorrect"
      ? words.filter((word) => incorrectIds.has(word.id) || questionWordIds.has(word.id))
      : words;
  if (!candidates.length && mode === "learned") {
    root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">${escapeHtml(set.title.toUpperCase())} · REVISION</p><h1>Review learned words</h1><p class="muted">Mark words learned in this set to build a focused review set.</p></div></div><button class="button button-primary" data-english-vocabulary>Go to vocabulary lessons →</button>`;
    root.querySelector("[data-english-vocabulary]").addEventListener("click", () => renderEnglishVocabulary(0, setId));
    return;
  }
  const word = candidates.find((item) => item.id === wordId) || candidates[Math.floor(Math.random() * candidates.length)];
  revisionCard = { mode, wordId: word?.id || null, revealed, setId };
  const lastAttempt = word ? [...state.english.wordAttempts].reverse().find((attempt) => attempt.wordId === word.id) : null;
  const missedWords = words.filter((item) => incorrectIds.has(item.id) || questionWordIds.has(item.id));
  const revisionPlan = setId === "set-2"
    ? [
      { day: 1, range: "Words 1–30", task: "Recall the meanings, synonyms, and antonyms." },
      { day: 2, range: "Missed words", task: "Review words you could not recall." },
      { day: 4, range: "All 30 words", task: "Recall again and write your own examples." }
    ]
    : data.english.revisionPlan;
  root.innerHTML = `<div class="page-heading english-heading"><div><button class="back-link" data-english-home>← English Aptitude</button><p class="eyebrow">VOCABULARY REVISION</p><h1>Recall, then check</h1><p class="muted">Use retrieval practice first. Reveal the answer only after you have tried to remember it.</p></div></div>
    <div class="english-revision-layout">
      <aside class="english-revision-sidebar"><p class="eyebrow">REVISION MODE</p>
        <button data-revision-mode="random" class="${mode === "random" ? "selected" : ""}">Random words <span>${words.length}</span></button>
        <button data-revision-mode="learned" class="${mode === "learned" ? "selected" : ""}">Previously learned <span>${words.filter((item) => state.english.learnedWords.includes(item.id)).length}</span></button>
        <button data-revision-mode="incorrect" class="${mode === "incorrect" ? "selected" : ""}">Frequently missed <span>${missedWords.length}</span></button>
        ${setId === "set-1" ? '<button data-revision-mode="synonyms">Synonym practice <span>→</span></button><button data-revision-mode="antonyms">Antonym practice <span>→</span></button><button data-revision-mode="sentences">Sentence completion <span>→</span></button>' : ""}
        <button data-revision-sets>Switch vocabulary set →</button>
      </aside>
      ${word ? `<article class="english-recall-card"><div class="english-word-meta"><span>${escapeHtml(set.title.toUpperCase())} · ${mode === "incorrect" ? "REVIEW A MISSED WORD" : mode === "learned" ? "LEARNED WORD REVIEW" : "RANDOM RECALL"} · ${String(word.number).padStart(3, "0")} / ${totalWords}</span><span>${lastAttempt ? `Last recall: ${lastAttempt.correct ? "got it" : "needs practice"}` : "New recall"}</span></div>
        <h2>${escapeHtml(word.word)}</h2><p class="english-recall-prompt">Say the meaning aloud, then try to recall its synonym and antonym.</p>
        ${revealed ? `<div class="english-recall-answer"><p><span class="eyebrow">MEANING</span>${escapeHtml(word.meaning)}</p><div><p><span class="eyebrow">SYNONYM</span><strong>${escapeHtml(word.synonym)}</strong></p><p><span class="eyebrow">ANTONYM</span><strong>${escapeHtml(word.antonym)}</strong></p></div><p class="english-recall-example">${escapeHtml(word.example)}</p></div>` : '<div class="english-recall-hidden">Meaning and word links are hidden. Give yourself a moment to recall them.</div>'}
        <div class="english-recall-actions">${revealed ? `<button class="button button-secondary" data-recall-grade="false">Need more practice</button><button class="button button-primary" data-recall-grade="true">Got it · next word</button>` : '<button class="button button-primary" id="reveal-word">Reveal meaning</button>'}<button class="text-button" id="random-word">Choose another random word ↻</button></div>
      </article>` : `<article class="english-recall-card"><h2>No missed vocabulary words yet</h2><p>Missed vocabulary recall cards will appear here. You can also review incorrect English questions.</p><button class="button button-primary" id="review-english-questions" ${wrongQuestions.length ? "" : "disabled"}>Review ${wrongQuestions.length} missed questions →</button></article>`}
    </div>
    <section class="english-revision-schedule"><div class="section-heading"><div><p class="eyebrow">${escapeHtml(set.title.toUpperCase())}</p><h2>Revision plan</h2></div><span>${revisionPlan.length} sessions</span></div><div class="english-schedule-grid">${revisionPlan.map((day) => `<article><span>DAY ${day.day}</span><strong>${escapeHtml(day.range)}</strong><small>${escapeHtml(day.task)}</small></article>`).join("")}</div></section>`;
  root.querySelector("[data-english-home]").addEventListener("click", renderEnglish);
  root.querySelectorAll("[data-revision-mode]").forEach((button) => button.addEventListener("click", () => {
    const nextMode = button.dataset.revisionMode;
    if (nextMode === "synonyms") return startEnglishTopicPractice("vocabulary", "synonyms");
    if (nextMode === "antonyms") return startEnglishTopicPractice("vocabulary", "antonyms");
    if (nextMode === "sentences") return startEnglishTopicPractice("vocabulary", "sentence-completion");
    renderEnglishRevision(nextMode, null, false, setId);
  }));
  root.querySelector("[data-revision-sets]").addEventListener("click", renderEnglishRevisionSets);
  root.querySelector("[data-english-vocabulary]")?.addEventListener("click", () => renderEnglishVocabulary(0, setId));
  root.querySelector("#review-english-questions")?.addEventListener("click", () => startPractice("incorrect", null, "english"));
  root.querySelector("#reveal-word")?.addEventListener("click", () => renderEnglishRevision(mode, word.id, true, setId));
  root.querySelector("#random-word")?.addEventListener("click", () => renderEnglishRevision(mode, null, false, setId));
  root.querySelectorAll("[data-recall-grade]").forEach((button) => button.addEventListener("click", () => {
    const correct = button.dataset.recallGrade === "true";
    state.english.wordAttempts.push({ wordId: word.id, correct, mode, date: Date.now() });
    if (correct && !state.english.learnedWords.includes(word.id)) state.english.learnedWords.push(word.id);
    persist();
    renderEnglishRevision(mode, null, false, setId);
  }));
}

function startEnglishTopicPractice(moduleId, topicId) {
  const module = englishModule(moduleId);
  const topic = module?.topics.find((item) => item.id === topicId);
  if (!module || !topic) {
    showNotice("That English practice topic could not be found.", true);
    return;
  }
  startPractice("all", null, "english", `English: ${module.title} / ${topic.title}`);
}

function startEnglishMixedPractice() {
  const questions = diversifyEnglishQuestions(balancedEnglishQuestionSet(null, 25)).map(randomizeEnglishQuestion);
  if (!questions.length) {
    showNotice("English questions are not available yet.", true);
    return;
  }
  practice = { mode: "all", pool: "english", category: null, questions, index: 0, selected: null, checked: false, results: {} };
  renderPractice();
}

function shuffledItems(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function englishVariantKey(question) {
  if (question.moduleId === "grammar" && question.topicId === "tenses") {
    const match = question.id.match(/(\d+)$/);
    const number = match ? Number(match[1]) : 0;
    if (number >= 1 && number <= 10) return "Present tense";
    if (number >= 11 && number <= 20) return "Present perfect and past";
    if (number >= 21 && number <= 30) return "Past tense sequence";
    if (number >= 31 && number <= 38) return "Future tense";
    if (number >= 39 && number <= 50) return "Mixed tense logic";
  }
  if (question.moduleId === "grammar" && question.topicId === "subject-verb-agreement") {
    const match = question.id.match(/(\d+)$/);
    const number = match ? Number(match[1]) : 0;
    if (number >= 1 && number <= 6) return "SVA finding the subject";
    if (number >= 7 && number <= 12) return "SVA distributive quantities";
    if (number >= 13 && number <= 17) return "SVA compound subjects";
    if (number >= 18 && number <= 24) return "SVA common traps";
    if (number >= 25 && number <= 30) return "SVA mixed challenging";
  }
  return `${question.moduleId}:${question.topicId}`;
}

function diversifyEnglishQuestions(items) {
  const groups = new Map();
  for (const question of items) {
    const key = englishVariantKey(question);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(question);
  }
  const variantGroups = shuffledItems([...groups.entries()].map(([key, questions]) => ({
    key,
    questions: shuffledItems(questions)
  })));
  const result = [];
  while (variantGroups.some((group) => group.questions.length)) {
    for (let index = variantGroups.length - 1; index >= 0; index -= 1) {
      const group = variantGroups[index];
      if (!group.questions.length) continue;
      result.push({ ...group.questions.pop(), tenseVariant: group.key });
      if (result.length === items.length) break;
    }
  }
  return result;
}

function randomizeEnglishQuestion(question) {
  const correctChoice = question.choices.find((choice) => choice.label === question.answer);
  if (!correctChoice) return question;
  const shuffledChoices = shuffledItems(question.choices);
  const answer = shuffledChoices.findIndex((choice) => choice.text === correctChoice.text);
  return {
    ...question,
    choices: shuffledChoices.map((choice, index) => ({
      ...choice,
      label: "ABCD"[index]
    })),
    answer: "ABCD"[answer]
  };
}

function balancedEnglishQuestionSet(moduleId, limit) {
  const modules = moduleId ? [englishModule(moduleId)].filter(Boolean) : data.english.modules;
  const moduleGroups = modules.map((module) => {
    const topicGroups = module.topics.map((topic) =>
      shuffledItems(englishMcqs().filter((question) =>
        question.moduleId === module.id && question.topicId === topic.id)));
    const moduleQuestions = [];
    while (topicGroups.some((group) => group.length)) {
      for (const group of topicGroups) {
        if (group.length) moduleQuestions.push(group.pop());
      }
    }
    return moduleQuestions;
  });
  const selected = [];
  while (selected.length < limit) {
    let foundQuestion = false;
    for (const group of moduleGroups) {
      if (!group.length) continue;
      selected.push(group.pop());
      foundQuestion = true;
      if (selected.length === limit) break;
    }
    if (!foundQuestion) break;
  }
  return diversifyEnglishQuestions(selected);
}

function physicsTopicId(chapter, index) {
  if (chapter.lesson) {
    const topicKey = chapter.topics[index].title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `physics-unit-${chapter.unit}-topic-${topicKey}`;
  }
  return `physics-unit-${chapter.unit}-topic-${index + 1}`;
}

function physicsChapterProgress(chapter) {
  const completed = chapter.topics.filter((_, index) => state.completed.includes(physicsTopicId(chapter, index))).length;
  return {
    completed,
    total: chapter.topics.length,
    percent: chapter.topics.length ? Math.round(completed / chapter.topics.length * 100) : 0
  };
}

function physicsOverallProgress() {
  const totals = physicsChapters().reduce((result, chapter) => {
    const progress = physicsChapterProgress(chapter);
    result.completed += progress.completed;
    result.total += progress.total;
    return result;
  }, { completed: 0, total: 0 });
  return { ...totals, percent: totals.total ? Math.round(totals.completed / totals.total * 100) : 0 };
}

function renderPhysics() {
  updateNav("physics");
  const progress = physicsOverallProgress();
  const questions = physicsMcqs();
  const questionIds = new Set(questions.map((question) => question.id));
  const attempts = state.attempts.filter((attempt) => questionIds.has(attempt.questionId));
  const correct = attempts.filter((attempt) => attempt.correct).length;
  const chapters = physicsChapters();
  const cards = chapters.map((chapter) => {
    const chapterProgress = physicsChapterProgress(chapter);
    const questionCount = chapter.questions.length;
    const hasDetailedExplanations = chapter.topics.every((topic) =>
      Array.isArray(topic.explanation) || typeof topic.contentHtml === "string"
    );
    return `<article class="physics-chapter-card">
      <div class="physics-card-head"><span class="chapter-number">UNIT ${chapter.unit}</span><span class="card-progress">${chapterProgress.completed}/${chapterProgress.total} topics</span></div>
      <h2>${escapeHtml(chapter.title)}</h2><p class="muted">Textbook pages ${escapeHtml(chapter.pages)} · ${questionCount} practice questions · ${hasDetailedExplanations ? "detailed explanations" : "overview content"}</p>
      <div class="progress-track"><span style="width:${chapterProgress.percent}%"></span></div>
      <div class="physics-card-actions"><button class="button button-secondary" data-physics-open="${chapter.id}">${hasDetailedExplanations ? "Read explanations" : "Open chapter"}</button><button class="text-button" data-physics-practice="${chapter.id}">Practice →</button></div>
    </article>`;
  }).join("");
  root.innerHTML = `  <div class="page-heading"><div><p class="eyebrow">SINDH TEXTBOOK BOARD · CLASS XII</p><h1>Physics preparation</h1><p class="muted">Concept-first lessons and chapter-wise MCQ practice, including every textbook exercise MCQ, for Units 15–28.</p></div><button class="button button-secondary" data-physics-formulas>Formula library</button></div>
    <section class="physics-stats">
      <article><span>Topics completed</span><strong>${progress.completed}<small> / ${progress.total}</small></strong><div class="progress-track"><span style="width:${progress.percent}%"></span></div></article>
      <article><span>Chapters available</span><strong>${chapters.length}</strong><small>Class XII · Units 15–28</small></article>
      <article><span>Questions attempted</span><strong>${attempts.length}</strong><small>${attempts.length ? `${Math.round(correct / attempts.length * 100)}% correct` : "Progress saved in this browser"}</small></article>
    </section>
    <div class="section-heading physics-units-heading"><div><p class="eyebrow">CHAPTER-WISE LEARNING</p><h2>Class XII units</h2></div><button class="text-button" data-physics-formulas>Browse formulas →</button></div>
    <div class="physics-chapter-grid">${cards}</div>`;
  root.querySelectorAll("[data-physics-open]").forEach((button) => button.addEventListener("click", () => renderPhysicsChapter(button.dataset.physicsOpen)));
  root.querySelectorAll("[data-physics-practice]").forEach((button) => button.addEventListener("click", () => startPractice("all", null, "physics", button.dataset.physicsPractice)));
  root.querySelectorAll("[data-physics-formulas]").forEach((button) => button.addEventListener("click", renderPhysicsFormulas));
}

function renderPhysicsFormulas() {
  updateNav("physics");
  const formulas = physicsChapters().flatMap((chapter) => chapter.formulas.map((formula, index) => ({
    chapter,
    formula,
    formulaId: `physics-formula-u${chapter.unit}-${index + 1}`
  })));
  const cards = formulas.map(({ chapter, formula, formulaId }) => {
    const searchText = `${chapter.title} ${formula.name} ${formula.equation} ${formula.variables}`.toLowerCase();
    return `<article class="physics-formula-card" id="${formulaId}" data-physics-formula-card data-search-text="${escapeHtml(searchText)}">
      <div class="physics-card-head"><span class="chapter-number">UNIT ${chapter.unit}</span><button class="text-button" data-physics-open="${chapter.id}">Open chapter →</button></div>
      <h2>${escapeHtml(formula.name)}</h2><code>${escapeHtml(formula.equation)}</code><p>${escapeHtml(formula.variables)}</p><small>${escapeHtml(chapter.title)}</small>
    </article>`;
  }).join("");
  root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">CLASS XII PHYSICS</p><h1>Formula library</h1><p class="muted">Search equations, terms and the unit they belong to.</p></div><button class="button button-secondary" data-physics-back>← Physics home</button></div>
    <label class="physics-formula-search" for="physics-formula-search"><span aria-hidden="true">⌕</span><input id="physics-formula-search" type="search" placeholder="Search formulas or units"></label>
    <div class="physics-formula-grid">${cards}</div>
    <div class="empty-state physics-formula-empty" hidden><h2>No matching formulas</h2><p>Try a different term, symbol or unit name.</p></div>`;
  root.querySelector("[data-physics-back]").addEventListener("click", renderPhysics);
  root.querySelectorAll("[data-physics-open]").forEach((button) => button.addEventListener("click", () => renderPhysicsChapter(button.dataset.physicsOpen)));
  root.querySelector("#physics-formula-search").addEventListener("input", (event) => {
    const query = event.currentTarget.value.trim().toLowerCase();
    let visible = 0;
    root.querySelectorAll("[data-physics-formula-card]").forEach((card) => {
      card.hidden = query && !card.dataset.searchText.includes(query);
      if (!card.hidden) visible += 1;
    });
    root.querySelector(".physics-formula-empty").hidden = visible > 0;
  });
}

function renderPhysicsChapter(chapterId) {
  const chapter = physicsChapters().find((item) => item.id === chapterId);
  if (!chapter) {
    root.innerHTML = `<div class="empty-state"><h1>Physics chapter not found</h1><p>Choose a chapter from the Physics library.</p><button class="button button-secondary" data-physics-back>Back to Physics</button></div>`;
    root.querySelector("[data-physics-back]").addEventListener("click", renderPhysics);
    return;
  }
  updateNav("physics");
  const progress = physicsChapterProgress(chapter);
  const topicLinks = chapter.topics.map((topic, index) => {
    const topicId = physicsTopicId(chapter, index);
    const complete = state.completed.includes(topicId);
    return `<button class="reader-link ${index === 0 ? "selected" : ""} ${complete ? "is-done" : ""}" data-physics-topic="${topicId}"><span class="reader-marker">${complete ? "✓" : "○"}</span><span>${escapeHtml(topic.title)}</span></button>`;
  }).join("");
  const topicCards = chapter.topics.map((topic, index) => {
    const topicId = physicsTopicId(chapter, index);
    const complete = state.completed.includes(topicId);
    const teacherGuide = topic.teacherGuide;
    const explanation = Array.isArray(topic.explanation)
      ? `<div class="physics-explanation"><p class="eyebrow">LEARN THE CONCEPT</p>${topic.explanation.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>`
      : topic.contentHtml
        ? `<div class="physics-explanation rich-content">${topic.contentHtml}</div>`
        : `<div class="physics-explanation"><p>${escapeHtml(topic.body)}</p><ul>${topic.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul></div>`;
    const teachingLead = teacherGuide
      ? `<div class="teacher-voice">${teacherGuide.leadInHtml}</div>`
      : "";
    const thinkAboutIt = teacherGuide
      ? `<aside class="think-about-it"><h3>Think About It</h3><div class="think-question"><strong>Question</strong>${teacherGuide.questionHtml}</div><p class="think-pause">Pause and reason it through before revealing the answer.</p><details><summary>Reveal the answer and reasoning</summary><div class="think-answer"><strong>Answer</strong>${teacherGuide.answerHtml}</div></details></aside>`
      : "";
    return `<article class="note-entry physics-topic-card" id="${topicId}" data-physics-topic-card="${topicId}">
      <h2>${escapeTitleHtml(topic.title)}</h2>${teachingLead}${explanation}${thinkAboutIt}
      <footer class="note-entry-footer"><span>Topic ${index + 1} of ${chapter.topics.length}</span><button class="button ${complete ? "button-complete" : "button-secondary"}" data-physics-complete="${topicId}">${complete ? "✓ Completed" : "Mark complete"}</button></footer>
    </article>`;
  }).join("");
  const formulaCards = chapter.formulas.map((formula) => `<article class="physics-formula-card"><h3>${escapeHtml(formula.name)}</h3><code>${escapeHtml(formula.equation)}</code><p>${escapeHtml(formula.variables)}</p></article>`).join("");
  const lesson = chapter.lesson;
  const lessonPanel = (eyebrow, title, html) => html
    ? `<section class="physics-lesson-panel note-entry"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2><div class="rich-content">${html}</div></section>`
    : "";
  const hasDetailedExplanations = chapter.topics.every((topic) =>
    Array.isArray(topic.explanation) || typeof topic.contentHtml === "string"
  );
  root.innerHTML = `<div class="physics-reader-actions"><button class="back-link" data-physics-back>← Physics library</button><button class="button button-primary" data-physics-practice="${chapter.id}">Practice ${chapter.questions.length} questions →</button></div>
    <div class="physics-reader-layout">
      <aside class="reader-sidebar"><span class="chapter-number">UNIT ${chapter.unit}</span><h2>${escapeTitleHtml(chapter.title)}</h2><div class="reader-progress-label"><span>Topics completed</span><strong data-physics-chapter-percent>${progress.percent}%</strong></div><div class="progress-track"><span data-physics-chapter-progress style="width:${progress.percent}%"></span></div><div class="reader-topic-list">${topicLinks}</div><button class="text-button physics-sidebar-formulas" data-physics-formulas>Open formula library →</button></aside>
      <div class="reader-main">
        <header class="reader-main-header"><p class="eyebrow">CLASS XII PHYSICS · TEXTBOOK PAGES ${escapeHtml(chapter.pages)}</p><h1>${escapeHtml(chapter.title)}</h1><p>${lesson ? "Learn each textbook concept from its foundations, then practise with worked examples and entry-test checkpoints." : "Start with the chapter introduction, follow the concepts in order, and use the examples to build the understanding needed for aptitude MCQs."}</p><div class="reader-topline"><span>${hasDetailedExplanations ? "Detailed explanations" : "Chapter overview"}</span><span>${chapter.topics.length} topics</span></div></header>
        ${lessonPanel("START HERE", "Chapter introduction", lesson?.introductionHtml)}
        ${lessonPanel("WHAT YOU WILL LEARN", "Learning objectives", lesson?.learningObjectivesHtml)}
        <div class="physics-topic-list">${topicCards}</div>
        ${lessonPanel("REVIEW THE CHAPTER", "Chapter summary", lesson?.summaryHtml)}
        ${lessonPanel("NED ENTRY-TEST PREPARATION", "Concepts to recognise", lesson?.nedFocusHtml)}
        ${lessonPanel("CHECK YOUR UNDERSTANDING", "Common mistakes", lesson?.commonMistakesHtml)}
        ${lessonPanel("QUICK REFERENCE", "Chapter formula sheet", lesson?.formulaSheetHtml)}
        ${chapter.revisionGuide ? `<section class="physics-revision-guide note-entry"><p class="eyebrow">COMPLETE REVISION · NED 2027 PREPARATION</p>${markdownToHtml(chapter.revisionGuide)}</section>` : ""}
        <section class="physics-chapter-formulas"><div class="section-heading"><div><p class="eyebrow">QUICK REFERENCE</p><h2>Key formulas</h2></div><button class="text-button" data-physics-formulas>All formulas →</button></div><div class="physics-formula-grid">${formulaCards}</div></section>
      </div>
    </div>`;
  root.querySelector("[data-physics-back]").addEventListener("click", renderPhysics);
  root.querySelectorAll("[data-physics-practice]").forEach((button) => button.addEventListener("click", () => startPractice("all", null, "physics", button.dataset.physicsPractice)));
  root.querySelectorAll("[data-physics-formulas]").forEach((button) => button.addEventListener("click", renderPhysicsFormulas));
  root.querySelectorAll("[data-physics-topic]").forEach((button) => button.addEventListener("click", () => {
    root.querySelectorAll("[data-physics-topic]").forEach((link) => link.classList.toggle("selected", link === button));
    document.getElementById(button.dataset.physicsTopic)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  root.querySelectorAll("[data-physics-complete]").forEach((button) => button.addEventListener("click", (event) => {
    const topicId = event.currentTarget.dataset.physicsComplete;
    const index = state.completed.indexOf(topicId);
    if (index >= 0) state.completed.splice(index, 1);
    else state.completed.push(topicId);
    persist();
    const complete = state.completed.includes(topicId);
    const topicButton = root.querySelector(`[data-physics-complete="${topicId}"]`);
    const topicLink = root.querySelector(`[data-physics-topic="${topicId}"]`);
    topicButton.classList.toggle("button-complete", complete);
    topicButton.classList.toggle("button-secondary", !complete);
    topicButton.textContent = complete ? "✓ Completed" : "Mark complete";
    topicLink.classList.toggle("is-done", complete);
    topicLink.querySelector(".reader-marker").textContent = complete ? "✓" : "○";
    const updatedProgress = physicsChapterProgress(chapter);
    root.querySelector("[data-physics-chapter-percent]").textContent = `${updatedProgress.percent}%`;
    root.querySelector("[data-physics-chapter-progress]").style.width = `${updatedProgress.percent}%`;
    showNotice(complete ? "Marked complete" : "Marked incomplete");
  }));
}

function renderTests() {
  updateNav("tests");
  const questions = keyedMcqs();
  const mixedQuestions = data.aptitudeMcqs.filter((question) => question.category === "Mixed Test");
  const englishTestCards = data.english.modules.map((module, index) => {
    const count = englishModuleQuestions(module.id).length;
    return `<article class="english-test-card"><span>ENGLISH · ${String(index + 1).padStart(2, "0")}</span><h3>${escapeHtml(module.title)}</h3><p>${count} keyed questions · up to 20 per test</p><button class="button button-secondary" data-english-module-test="${module.id}">Start module test →</button></article>`;
  }).join("");
  const recentTests = [...state.tests].slice(-4).reverse();
  root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">PRACTICE</p><h1>Practice tests</h1><p class="muted">Choose a timed chapter MCQ test or the supplied Class 12 mixed entry test.</p></div></div>
    <div class="test-dashboard-grid">
      <section class="test-setup-card"><p class="eyebrow">TIMED MODE · CHAPTER MCQS</p><h2>Computer Science MCQs</h2><p class="muted">${questions.length} answer-keyed questions from your chapter notes.</p>
        <label class="field-label" for="chapter-test-duration">Time limit</label><select id="chapter-test-duration" class="select-control"><option value="15">15 minutes</option><option value="20" selected>20 minutes</option><option value="30">30 minutes</option></select>
        <div class="test-meta"><span>${questions.length} questions</span><span>1 point each</span></div><button class="button button-primary" data-start-test="chapter" ${questions.length ? "" : "disabled"}>Start test <span>→</span></button>
      </section>
      <section class="test-setup-card"><p class="eyebrow">TIMED MODE · CLASS 12 ENTRY TEST</p><h2>Mixed aptitude test</h2><p class="muted">The supplied six-unit bank includes this original mixed test.</p>
        <label class="field-label" for="mixed-test-duration">Time limit</label><select id="mixed-test-duration" class="select-control"><option value="20">20 minutes</option><option value="40" selected>40 minutes</option><option value="60">60 minutes</option></select>
        <div class="test-meta"><span>${mixedQuestions.length} questions</span><span>1 point each</span></div><button class="button button-primary" data-start-test="aptitude" data-test-category="Mixed Test" ${mixedQuestions.length ? "" : "disabled"}>Start test <span>→</span></button>
      </section>
      <section class="history-card"><p class="eyebrow">RECENT ATTEMPTS</p><h2>Test history</h2>${recentTests.length ? recentTests.map((test) => `<div class="history-row"><div><strong>${test.score}/${test.total}</strong><small>${escapeHtml(test.title || "Practice test")} · ${new Date(test.date).toLocaleDateString()}</small></div><span class="history-percent">${Math.round(test.score / test.total * 100)}%</span></div>`).join("") : `<p class="muted history-empty">Your completed tests will appear here.</p>`}</section>
    </div>
    <section class="english-test-section"><div class="section-heading"><div><p class="eyebrow">NED ENGLISH APTITUDE</p><h2>English module tests</h2><p class="muted">Each module test draws from its actual topic question bank. The mixed mock draws across all six modules.</p></div><button class="button button-primary" id="english-mixed-test">Start English mixed mock · 30 min</button></div><div class="english-test-grid">${englishTestCards}</div></section>
    <section class="practice-section"><div class="section-heading"><div><p class="eyebrow">UNTIMED MODE</p><h2>Review individual questions</h2></div></div><div class="mode-grid">
      <button class="mode-card" data-start-practice="all"><span>01</span><strong>Practice</strong><small>Check each answer immediately.</small><b>${questions.length} questions →</b></button>
      <button class="mode-card" data-start-practice="incorrect"><span>02</span><strong>Incorrect</strong><small>Retry questions answered incorrectly.</small><b>${incorrectQuestionIds().length} to review →</b></button>
      <button class="mode-card" data-start-practice="bookmarked"><span>03</span><strong>Bookmarked</strong><small>Return to saved questions.</small><b>${bookmarkMcqCount()} saved →</b></button>
      <button class="mode-card" data-start-practice="unanswered"><span>04</span><strong>Unanswered</strong><small>Try questions with no recorded attempt.</small><b>${unansweredQuestionCount()} to try →</b></button>
    </div></section>`;
  document.querySelectorAll("[data-start-test]").forEach((button) => button.addEventListener("click", () => {
    const pool = button.dataset.startTest;
    const durationId = pool === "aptitude" ? "#mixed-test-duration" : "#chapter-test-duration";
    startTest(pool, button.dataset.testCategory || null, Number(document.querySelector(durationId).value));
  }));
  root.querySelectorAll("[data-english-module-test]").forEach((button) =>
    button.addEventListener("click", () => startTest("english", button.dataset.englishModuleTest, 20)));
  root.querySelector("#english-mixed-test").addEventListener("click", () => startTest("english", null, 30));
  document.querySelectorAll("[data-start-practice]").forEach((button) => button.addEventListener("click", () => startPractice(button.dataset.startPractice)));
}

function getLatestAttempts() {
  const latest = new Map();
  for (const attempt of state.attempts) latest.set(attempt.questionId, attempt);
  return latest;
}
function incorrectQuestionIds(pool = "chapter") {
  const ids = new Set(poolQuestions(pool).map((question) => question.id));
  return [...getLatestAttempts()].filter(([id, attempt]) => ids.has(id) && attempt.correct === false).map(([id]) => id);
}
function bookmarkMcqCount(pool = "chapter") {
  const ids = new Set(poolQuestions(pool).map((question) => question.id));
  return state.bookmarks.filter((id) => ids.has(id)).length;
}
function unansweredQuestionCount(pool = "chapter") {
  const latest = getLatestAttempts();
  return poolQuestions(pool).filter((question) => !latest.has(question.id)).length;
}

function startPractice(mode, questionId = null, pool = "chapter", category = null) {
  const all = poolQuestions(pool).filter((question) => !category || (
    pool === "english" || pool === "aptitude" ? question.category === category
      : pool === "book" ? question.unitId === category
        : question.chapterId === category
  ));
  const latest = getLatestAttempts();
  let questions = all;
  if (mode === "incorrect") questions = all.filter((question) => incorrectQuestionIds(pool).includes(question.id));
  if (mode === "bookmarked") questions = all.filter((question) => state.bookmarks.includes(question.id));
  if (mode === "unanswered") questions = all.filter((question) => !latest.has(question.id));
  if (pool === "english") questions = diversifyEnglishQuestions(questions).map(randomizeEnglishQuestion);
  if (!questions.length) {
    showNotice(mode === "all" && pool === "book" ? "No textbook MCQs are available yet."
      : mode === "all" ? "No keyed MCQs are available yet."
        : "There are no questions in this review set yet.");
    return;
  }
  const startIndex = questionId ? questions.findIndex((question) => question.id === questionId) : 0;
  practice = { mode, pool, category, questions, index: Math.max(startIndex, 0), selected: null, checked: false, results: {} };
  renderPractice();
}

function renderPractice() {
  if (!practice) return renderTests();
  const question = practice.questions[practice.index];
  updateNav(practice.pool === "english" ? "english"
    : practice.pool === "physics" ? "physics"
    : practice.pool === "physics-aptitude" || practice.pool === "aptitude" ? "aptitude"
      : practice.pool === "physics-book" || practice.pool === "mcqs" || practice.pool === "book" ? "mcqs"
        : "tests");
  const latest = getLatestAttempts().get(question.id);
  const bookmarked = state.bookmarks.includes(question.id);
  const correctLabel = question.choices.find((choice) => choice.label === question.answer)?.text || question.answer;
  const options = question.choices.map((choice) => {
    let classes = "answer-option";
    if (practice.selected === choice.label) classes += " selected";
    if (practice.checked && question.answer && choice.label === question.answer) classes += " option-correct";
    if (practice.checked && question.answer && practice.selected === choice.label && choice.label !== question.answer) classes += " option-wrong";
    return `<button class="${classes}" data-option="${choice.label}" ${practice.checked ? "disabled" : ""}><span class="option-key">${choice.label}</span><span>${escapeHtml(choice.text)}</span>${practice.checked && choice.label === question.answer ? '<span class="option-check">✓</span>' : ""}</button>`;
  }).join("");
  const backLabel = practice.pool === "english" ? "English Aptitude"
    : practice.pool === "physics" ? "Physics"
    : practice.pool === "physics-aptitude" || practice.pool === "aptitude" ? "aptitude"
      : practice.pool === "physics-book" || practice.pool === "mcqs" || practice.pool === "book" ? "chapter MCQs" : "practice tests";
  const practiceLabel = practice.pool === "english" ? "NED ENGLISH APTITUDE "
    : practice.pool === "physics" ? "CLASS 12 PHYSICS "
    : practice.pool === "physics-aptitude" ? "PHYSICS APTITUDE "
      : practice.pool === "physics-book" ? "PHYSICS TEXTBOOK MCQ "
        : practice.pool === "aptitude" ? "CLASS 12 ENTRY-TEST "
          : practice.pool === "book" || practice.pool === "mcqs" ? "CHAPTER MCQ " : "";
  root.innerHTML = `<div class="practice-shell"><button class="back-link" id="practice-back">← Back to ${backLabel}</button><div class="practice-heading"><div><p class="eyebrow">${practiceLabel}${escapeHtml(practice.mode === "all" ? "PRACTICE MODE" : `${practice.mode.toUpperCase()} REVIEW`)}</p><h1>Question ${practice.index + 1}<span class="muted"> of ${practice.questions.length}</span></h1></div><div class="question-progress"><span class="question-progress-label">Progress</span>${Math.round((practice.index + 1) / practice.questions.length * 100)}%<div class="progress-track"><span style="width:${Math.round((practice.index + 1) / practice.questions.length * 100)}%"></span></div></div></div>
      <div class="practice-grid"><aside class="question-map">${practice.questions.map((item, index) => `<button class="question-map-item ${index === practice.index ? "current" : ""} ${getLatestAttempts().get(item.id)?.correct === true ? "was-correct" : getLatestAttempts().get(item.id)?.correct === false ? "was-wrong" : ""}" data-practice-index="${index}">${String(index + 1).padStart(2, "0")}</button>`).join("")}</aside>
      <article class="mcq-card"><div class="mcq-meta"><span>${escapeHtml(question.category)}${question.type ? ` · ${escapeHtml(question.type)} · ${escapeHtml(question.difficulty)}` : ""}</span>${question.pool === "physics" ? "" : `<button class="bookmark-inline ${bookmarked ? "bookmarked" : ""}" data-toggle-bookmark="${question.id}">${bookmarked ? "◆ Saved" : "◇ Save question"}</button>`}</div>${question.passage ? `<aside class="english-question-passage"><p class="eyebrow">${escapeHtml(question.passage.source)}</p><h3>${escapeHtml(question.passage.title)}</h3>${question.passage.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</aside>` : ""}<h2>${escapeHtml(question.question)}</h2><div class="option-list">${options}</div>
      ${question.sourceHref ? `<p class="textbook-question-source"><a href="${escapeHtml(question.sourceHref)}" target="_blank" rel="noreferrer">Open this page in the textbook ↗</a></p>` : ""}
      ${practice.checked ? `<div class="feedback-box ${question.answer ? (practice.selected === question.answer ? "feedback-correct" : "feedback-wrong") : ""}"><strong>${question.answer ? (practice.selected === question.answer ? "Correct" : "Not quite") : "Answer unavailable"}</strong><p>${question.answer ? (practice.selected === question.answer ? "That matches the answer key." : `Correct answer: ${escapeHtml(correctLabel)}.`) : "An answer is not available for this question yet."}</p>${question.explanation ? `<p>${escapeHtml(question.explanation)}</p>` : ""}</div>` : ""}
      <div class="mcq-footer">${latest ? `<span class="muted">Previous attempt: ${latest.correct ? "correct" : "incorrect"}</span>` : "<span></span>"}<div><button class="button button-secondary" id="practice-prev" ${practice.index === 0 ? "disabled" : ""}>← Previous</button>${!practice.checked ? `<button class="button button-secondary" id="practice-skip">${practice.index === practice.questions.length - 1 ? "Finish &amp; see results" : "Skip →"}</button><button class="button button-primary" id="check-answer" ${practice.selected ? "" : "disabled"}>${question.answer ? "Check answer" : "Check key availability"}</button>` : `<button class="button button-primary" id="practice-next">${practice.index === practice.questions.length - 1 ? "Finish review" : "Next question"} <span>→</span></button>`}</div></div></article></div></div>`;
  document.querySelector("#practice-back").addEventListener("click", () => {
    const pool = practice.pool;
    practice = null;
    if (pool === "english") renderEnglish();
    else if (pool === "physics") renderPhysics();
    else if (pool === "physics-aptitude" || pool === "aptitude") renderAptitude();
    else if (pool === "physics-book" || pool === "mcqs" || pool === "book") renderMcqs();
    else renderTests();
  });
  document.querySelectorAll("[data-option]").forEach((button) => button.addEventListener("click", () => { practice.selected = button.dataset.option; renderPractice(); }));
  document.querySelectorAll("[data-practice-index]").forEach((button) => button.addEventListener("click", () => { practice.index = Number(button.dataset.practiceIndex); practice.selected = null; practice.checked = false; renderPractice(); }));
  document.querySelector("#practice-prev").addEventListener("click", () => {
    if (practice.index > 0) {
      practice.index -= 1;
      practice.selected = null;
      practice.checked = false;
      renderPractice();
    }
  });
  document.querySelector("#practice-skip")?.addEventListener("click", () => {
    if (practice.index === practice.questions.length - 1) return renderPracticeSummary();
    if (practice.index < practice.questions.length - 1) {
      practice.index += 1;
      practice.selected = null;
      practice.checked = false;
      renderPractice();
    }
  });
  document.querySelector("[data-toggle-bookmark]")?.addEventListener("click", toggleBookmark);
  document.querySelector("#check-answer")?.addEventListener("click", () => {
    if (!practice.selected) return;
    if (question.answer) {
      const correct = practice.selected === question.answer;
      state.attempts.push({
        questionId: question.id,
        selected: practice.selected,
        correct,
        date: Date.now(),
        mode: "practice",
        ...(question.pool === "english" ? {
          moduleId: question.moduleId,
          topicId: question.topicId,
          wordId: question.wordId
        } : {})
      });
      if (question.pool === "english" && question.wordId) {
        state.english.wordAttempts.push({ wordId: question.wordId, correct, mode: "practice", date: Date.now() });
      }
      practice.results[question.id] = { selected: practice.selected, correct };
      persist();
    }
    practice.checked = true;
    renderPractice();
  });
  document.querySelector("#practice-next")?.addEventListener("click", () => {
    if (practice.index < practice.questions.length - 1) {
      practice.index += 1;
      practice.selected = null;
      practice.checked = false;
      renderPractice();
    } else {
      renderPracticeSummary();
    }
  });
}

function leavePractice() {
  const pool = practice?.pool;
  practice = null;
  if (pool === "english") renderEnglish();
  else if (pool === "physics") renderPhysics();
  else if (pool === "physics-aptitude" || pool === "aptitude") renderAptitude();
  else if (pool === "physics-book" || pool === "mcqs" || pool === "book") renderMcqs();
  else renderTests();
}

function renderPracticeSummary() {
  const session = practice;
  const rows = session.questions.map((question) => ({ question, result: session.results[question.id] }));
  const correct = rows.filter((row) => row.result?.correct).length;
  const wrong = rows.filter((row) => row.result && !row.result.correct).length;
  const skipped = rows.length - correct - wrong;
  const percent = rows.length ? Math.round(correct / rows.length * 100) : 0;
  const isPhysicsPool = ["physics", "physics-book", "physics-aptitude"].includes(session.pool);
  const retryable = !isPhysicsPool && wrong + skipped > 0;
  updateNav(session.pool === "english" ? "english"
    : session.pool === "physics" ? "physics"
    : session.pool === "physics-aptitude" || session.pool === "aptitude" ? "aptitude"
      : session.pool === "tests" ? "tests" : "mcqs");
  root.innerHTML = `<div class="result-shell"><div class="result-badge">${percent}%</div><p class="eyebrow">Set complete</p>
    <h1>${correct === rows.length ? "Perfect score." : `You got ${correct} of ${rows.length} right.`}</h1>
    <p class="muted">${wrong ? `${wrong} answer${wrong === 1 ? " was" : "s were"} wrong — review them below.` : skipped ? `${skipped} question${skipped === 1 ? " was" : "s were"} skipped.` : "Every answer was correct."}</p>
    <div class="result-stats"><div><span>Correct</span><strong class="correct-text">${correct}</strong></div><div><span>Wrong</span><strong class="wrong-text">${wrong}</strong></div><div><span>Skipped</span><strong>${skipped}</strong></div></div>
    <div class="result-actions">${retryable ? '<button class="button button-primary" id="retry-missed">Retry wrong &amp; skipped</button>' : ""}<button class="button button-secondary" id="summary-done">Back to ${session.pool === "english" ? "English Aptitude" : session.pool === "physics" ? "Physics" : session.pool === "physics-aptitude" || session.pool === "aptitude" ? "aptitude" : "chapter MCQs"}</button></div>
    <div class="result-review" id="summary-review">${rows.map(({ question, result }, index) => {
      const answer = question.choices.find((choice) => choice.label === question.answer)?.text || question.answer;
      const picked = result ? question.choices.find((choice) => choice.label === result.selected)?.text || result.selected : null;
      const status = !result ? ["Skipped", "skipped-text"] : result.correct ? ["Correct", "correct-text"] : ["Wrong", "wrong-text"];
      return `<div class="result-review-row row-${status[0].toLowerCase()}"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(question.question)}</strong><small>${picked ? `Your answer: ${escapeHtml(picked)}` : "Not answered"}${result?.correct ? "" : ` · Correct answer: ${escapeHtml(answer)}`}</small>${question.explanation ? `<small>${escapeHtml(question.explanation)}</small>` : ""}</div><b class="${status[1]}">${status[0]}</b></div>`;
    }).join("")}</div></div>`;
  document.querySelector("#summary-done").addEventListener("click", leavePractice);
  document.querySelector("#retry-missed")?.addEventListener("click", () => {
    const ids = new Set(rows.filter((row) => !row.result?.correct).map((row) => row.question.id));
    practice = { ...session, questions: session.questions.filter((question) => ids.has(question.id)), index: 0, selected: null, checked: false, results: {} };
    renderPractice();
  });
}

function startTest(pool = "chapter", category = null, durationMinutes = 20) {
  const available = poolQuestions(pool).filter((question) => !category || (
    pool === "english" ? question.moduleId === category : question.category === category
  ));
  const questions = pool === "english"
    ? balancedEnglishQuestionSet(category, category ? 20 : 40)
    : available;
  const randomizedQuestions = pool === "english"
    ? diversifyEnglishQuestions(questions).map(randomizeEnglishQuestion)
    : questions;
  if (!randomizedQuestions.length) {
    showNotice("There are no keyed questions in this test set.");
    return;
  }
  activeTest = {
    pool,
    category,
    title: pool === "english"
      ? category ? `${englishModule(category)?.title || "English"} module test` : "English Aptitude mixed mock"
      : pool === "aptitude" ? (category || "Class 12 entry-test questions") : "Computer Science chapter MCQs",
    questions: randomizedQuestions,
    answers: {},
    marked: [],
    index: 0,
    endsAt: Date.now() + durationMinutes * 60 * 1000
  };
  practice = null;
  renderTestQuestion();
  testTimer = setInterval(() => {
    if (!activeTest) return;
    const remaining = Math.max(0, activeTest.endsAt - Date.now());
    const timer = document.querySelector("#test-timer");
    if (timer) timer.textContent = formatTime(remaining);
    if (remaining <= 0) submitTest(true);
  }, 1000);
}

function formatTime(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  return `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(totalSeconds % 60).padStart(2, "0")}`;
}

function renderTestQuestion() {
  if (!activeTest) return;
  updateNav(activeTest.pool === "english" ? "english" : activeTest.pool === "aptitude" ? "aptitude" : "tests");
  const question = activeTest.questions[activeTest.index];
  const selected = activeTest.answers[question.id];
  const percentage = Math.round(Object.keys(activeTest.answers).length / activeTest.questions.length * 100);
  root.innerHTML = `<div class="test-shell"><div class="test-topline"><button class="back-link" id="exit-test">← Exit test</button><div class="test-clock"><span class="status-dot"></span><span id="test-timer">${formatTime(activeTest.endsAt - Date.now())}</span></div></div>
    <div class="practice-heading"><div><p class="eyebrow">${escapeHtml(activeTest.pool === "english" ? `NED ENGLISH · ${activeTest.title.toUpperCase()}` : activeTest.pool === "aptitude" ? `CLASS 12 · ${activeTest.title.toUpperCase()}` : "CHAPTER MCQS · TIMED TEST")}</p><h1>Question ${activeTest.index + 1}<span class="muted"> / ${activeTest.questions.length}</span></h1></div><div class="question-progress">${percentage}% answered<div class="progress-track"><span style="width:${percentage}%"></span></div></div></div>
    <div class="practice-grid"><aside class="question-map">${activeTest.questions.map((item, index) => `<button class="question-map-item ${index === activeTest.index ? "current" : ""} ${activeTest.answers[item.id] ? "was-correct" : ""} ${activeTest.marked.includes(item.id) ? "is-marked" : ""}" data-test-index="${index}">${String(index + 1).padStart(2, "0")}</button>`).join("")}</aside>
    <article class="mcq-card"><div class="mcq-meta"><span>${escapeHtml(question.category)}</span><button class="bookmark-inline ${activeTest.marked.includes(question.id) ? "bookmarked" : ""}" id="mark-for-review">${activeTest.marked.includes(question.id) ? "◆ Marked for review" : "◇ Mark for review"}</button></div>${question.passage ? `<aside class="english-question-passage"><p class="eyebrow">${escapeHtml(question.passage.source)}</p><h3>${escapeHtml(question.passage.title)}</h3>${question.passage.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</aside>` : ""}<h2>${escapeHtml(question.question)}</h2><div class="option-list">${question.choices.map((choice) => `<button class="answer-option ${selected === choice.label ? "selected" : ""}" data-test-option="${choice.label}"><span class="option-key">${choice.label}</span><span>${escapeHtml(choice.text)}</span></button>`).join("")}</div>
    <div class="mcq-footer"><button class="button button-secondary" id="test-prev" ${activeTest.index === 0 ? "disabled" : ""}>← Previous</button><div><button class="button button-secondary" id="test-next" ${activeTest.index === activeTest.questions.length - 1 ? "disabled" : ""}>Next →</button><button class="button button-primary" id="submit-test">Submit test</button></div></div></article></div></div>`;
  document.querySelector("#exit-test").addEventListener("click", () => {
    if (window.confirm("Exit this test? Your current answers will not be saved.")) stopTest();
  });
  document.querySelectorAll("[data-test-option]").forEach((button) => button.addEventListener("click", () => {
    activeTest.answers[question.id] = button.dataset.testOption;
    renderTestQuestion();
  }));
  document.querySelectorAll("[data-test-index]").forEach((button) => button.addEventListener("click", () => { activeTest.index = Number(button.dataset.testIndex); renderTestQuestion(); }));
  document.querySelector("#mark-for-review").addEventListener("click", () => {
    const index = activeTest.marked.indexOf(question.id);
    if (index >= 0) activeTest.marked.splice(index, 1);
    else activeTest.marked.push(question.id);
    renderTestQuestion();
  });
  document.querySelector("#test-prev").addEventListener("click", () => { activeTest.index -= 1; renderTestQuestion(); });
  document.querySelector("#test-next").addEventListener("click", () => { activeTest.index += 1; renderTestQuestion(); });
  document.querySelector("#submit-test").addEventListener("click", () => submitTest(false));
}

function stopTest() {
  const pool = activeTest?.pool;
  clearInterval(testTimer);
  testTimer = null;
  activeTest = null;
  if (pool === "english") renderEnglish();
  else renderTests();
}

function submitTest(autoSubmitted) {
  if (!activeTest) return;
  if (!autoSubmitted && !window.confirm("Submit this test and see your result?")) return;
  clearInterval(testTimer);
  testTimer = null;
  const total = activeTest.questions.length;
  const attempted = Object.keys(activeTest.answers).length;
  const score = activeTest.questions.reduce((sum, question) => sum + (activeTest.answers[question.id] === question.answer ? 1 : 0), 0);
  const record = {
    id: `test-${Date.now()}`,
    score,
    total,
    attempted,
    date: Date.now(),
    title: activeTest.title,
    pool: activeTest.pool,
    moduleId: activeTest.pool === "english" ? activeTest.category : null,
    questionIds: activeTest.questions.map((question) => question.id),
    answers: { ...activeTest.answers }
  };
  state.tests.push(record);
  state.attempts.push(...activeTest.questions.filter((question) => activeTest.answers[question.id]).map((question) => ({
    questionId: question.id,
    selected: activeTest.answers[question.id],
    correct: activeTest.answers[question.id] === question.answer,
    date: Date.now(),
    mode: "test",
    ...(question.pool === "english" ? {
      moduleId: question.moduleId,
      topicId: question.topicId,
      wordId: question.wordId
    } : {})
  })));
  activeTest.questions.filter((question) => question.pool === "english" && question.wordId && activeTest.answers[question.id])
    .forEach((question) => state.english.wordAttempts.push({
      wordId: question.wordId,
      correct: activeTest.answers[question.id] === question.answer,
      mode: "test",
      date: Date.now()
    }));
  activeTest = null;
  persist();
  renderTestResult(record, autoSubmitted);
}

function renderTestResult(record, autoSubmitted) {
  updateNav(record.pool === "english" ? "english" : "tests");
  const accuracy = Math.round(record.score / record.total * 100);
  const questions = (record.questionIds || []).map(findMcq).filter(Boolean);
  root.innerHTML = `<div class="result-shell"><div class="result-badge">${accuracy}%</div><p class="eyebrow">${autoSubmitted ? "TIME EXPIRED" : "TEST SUBMITTED"}</p><h1>Test complete.</h1><p class="muted">${escapeHtml(record.title || "Test")}: your answers have been saved on this device.</p><div class="result-stats"><div><span>SCORE</span><strong>${record.score}<small> / ${record.total}</small></strong></div><div><span>ANSWERED</span><strong>${record.attempted}<small> / ${record.total}</small></strong></div><div><span>ACCURACY</span><strong>${accuracy}<small>%</small></strong></div></div><div class="result-actions"><button class="button button-primary" id="review-test">Review answers</button><button class="button button-secondary" id="back-tests">Back to tests</button></div><div class="result-review" id="result-review" hidden>${questions.map((question, index) => {
    const selected = record.answers[question.id];
    const answer = question.choices.find((choice) => choice.label === question.answer)?.text || question.answer;
    return `<div class="result-review-row"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(question.question)}</strong><small>${selected ? `Your answer: ${escapeHtml(selected)} · ` : "Not answered · "}Correct answer: ${escapeHtml(answer)}</small>${question.explanation ? `<small>${escapeHtml(question.explanation)}</small>` : ""}</div><b class="${selected === question.answer ? "correct-text" : "wrong-text"}">${selected === question.answer ? "Correct" : "Review"}</b></div>`;
  }).join("")}</div></div>`;
  document.querySelector("#review-test").addEventListener("click", () => {
    const review = document.querySelector("#result-review");
    review.hidden = !review.hidden;
    document.querySelector("#review-test").textContent = review.hidden ? "Review answers" : "Hide answers";
  });
  document.querySelector("#back-tests").addEventListener("click", () => {
    if (record.pool === "english" && record.moduleId) renderEnglishModule(record.moduleId);
    else if (record.pool === "english") renderEnglish();
    else renderTests();
  });
}

function toggleBookmark(event) {
  const id = event.currentTarget.dataset.toggleBookmark;
  const index = state.bookmarks.indexOf(id);
  if (index >= 0) state.bookmarks.splice(index, 1);
  else state.bookmarks.push(id);
  persist();
  showNotice(index >= 0 ? "Bookmark removed" : "Saved to bookmarks");
  if (currentView === "chapters" && currentChapterId) {
    const bookmarked = state.bookmarks.includes(id);
    root.querySelectorAll(`[data-toggle-bookmark="${id}"]`).forEach((button) => {
      button.classList.toggle("bookmarked", bookmarked);
      button.textContent = bookmarked ? "◆" : "◇";
      button.setAttribute("aria-label", bookmarked ? "Remove bookmark" : "Bookmark topic");
    });
  }
  else if (practice) renderPractice();
  else if (currentView === "bookmarks") renderBookmarks();
}

function renderBookmarks() {
  updateNav("bookmarks");
  const notes = state.bookmarks.map(findEntry).filter(Boolean);
  const mcqs = allMcqs().filter((question) => state.bookmarks.includes(question.id));
  root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">YOUR STUDY</p><h1>Bookmarks</h1><p class="muted">Notes and questions you saved for another pass.</p></div></div>
    ${notes.length + mcqs.length ? `<div class="bookmark-list">${notes.map((item) => `<button class="bookmark-row" data-bookmark-entry="${item.chapter.id}" data-entry="${item.id}"><span class="bookmark-tag">CH ${item.chapter.number}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.chapter.title)} · ${escapeHtml(item.section)}</small></span><span>→</span></button>`).join("")}${mcqs.map((question) => `<button class="bookmark-row" data-bookmark-mcq="${question.id}"><span class="bookmark-tag">MCQ</span><span><strong>${escapeHtml(question.question)}</strong><small>${escapeHtml(question.category)} · ${question.pool === "aptitude" ? "Class 12 entry test" : question.pool === "book" ? "Textbook MCQs" : findChapter(question.chapterId)?.title || "Chapter MCQs"}</small></span><span>→</span></button>`).join("")}</div>` : `<div class="empty-state"><span class="missing-icon">◇</span><h2>No bookmarks yet</h2><p>Save a note or practice question to find it here.</p></div>`}`;
  document.querySelectorAll("[data-bookmark-entry]").forEach((button) => button.addEventListener("click", () => renderChapter(button.dataset.bookmarkEntry, button.dataset.entry)));
  document.querySelectorAll("[data-bookmark-mcq]").forEach((button) => button.addEventListener("click", () => {
    const question = findMcq(button.dataset.bookmarkMcq);
    const pool = question?.pool === "english" ? "english"
      : question?.pool === "aptitude" ? "aptitude"
        : question?.pool === "book" ? "book" : "mcqs";
    const category = pool === "english" ? question?.category
      : pool === "mcqs" ? question?.chapterId
        : pool === "book" ? question?.unitId : null;
    startPractice("bookmarked", button.dataset.bookmarkMcq, pool, category);
  }));
}

function renderProgress() {
  updateNav("progress");
  const stats = mcqStats();
  const tests = [...state.tests].reverse();
  const chapterRows = data.chapters.map((chapter) => {
    const percent = chapterPercent(chapter);
    const completed = chapter.entries.filter((entry) => state.completed.includes(entry.id)).length;
    return `<div class="progress-row"><div><span class="chapter-number">CHAPTER ${String(chapter.number).padStart(2, "0")}</span><strong>${escapeHtml(chapter.title)}</strong></div><span class="progress-fraction">${completed} / ${chapter.entries.length}</span><div class="progress-track"><span style="width:${percent}%"></span></div><b>${percent}%</b></div>`;
  }).join("");
  const categoryStats = [...new Set(allMcqs().map((question) => question.category))].map((category) => {
    const questions = allMcqs().filter((question) => question.category === category);
    const correct = questions.reduce((count, question) => count + (getLatestAttempts().get(question.id)?.correct ? 1 : 0), 0);
    return `<div class="category-progress"><span>${escapeHtml(category)}</span><strong>${correct}/${questions.length}</strong><div class="progress-track"><span style="width:${questions.length ? correct / questions.length * 100 : 0}%"></span></div></div>`;
  }).join("");
  root.innerHTML = `<div class="page-heading"><div><p class="eyebrow">YOUR STUDY</p><h1>Progress</h1><p class="muted">A clear view of what you have covered and practised.</p></div></div>
    <div class="progress-summary"><article><span>NOTES COMPLETED</span><strong>${overallProgress()}<small>%</small></strong></article><article><span>MCQ ACCURACY</span><strong>${stats.total ? Math.round(stats.correct / stats.total * 100) : 0}<small>%</small></strong></article><article><span>TEST ATTEMPTS</span><strong>${state.tests.length}</strong></article></div>
    <section class="progress-panel"><div class="section-heading"><div><p class="eyebrow">CHAPTERS</p><h2>Reading progress</h2></div></div><div class="progress-rows">${chapterRows}</div></section>
    <div class="progress-detail-grid"><section class="progress-panel"><p class="eyebrow">PRACTICE</p><h2>Category performance</h2>${categoryStats || '<p class="muted">No MCQ categories loaded.</p>'}</section><section class="progress-panel"><p class="eyebrow">TEST HISTORY</p><h2>Previous attempts</h2>${tests.length ? tests.slice(0, 5).map((test) => `<div class="history-row"><div><strong>${test.score}/${test.total}</strong><small>${new Date(test.date).toLocaleString()}</small></div><span class="history-percent">${Math.round(test.score / test.total * 100)}%</span></div>`).join("") : '<p class="muted">No tests completed yet.</p>'}</section></div>
    <div class="progress-data-warning"><span>ⓘ</span><p>Study records are stored in this browser only. Clearing browser data will remove saved progress.</p></div>`;
}

function bindNavigationActions() {
  root.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.view)));
  root.querySelectorAll("[data-open-chapter]").forEach((button) => button.addEventListener("click", () => renderChapter(button.dataset.openChapter)));
  root.querySelector("[data-continue]")?.addEventListener("click", (event) => {
    renderChapter(event.currentTarget.dataset.continue, event.currentTarget.dataset.entry);
  });
}

function bindReaderActions() {
  root.querySelector("#focus-reading")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    const focusMode = root.querySelector(".reader-layout").classList.toggle("reader-focus-mode");
    button.textContent = focusMode ? "Exit focus" : "Focus reading";
    button.setAttribute("aria-pressed", String(focusMode));
  });
  root.querySelectorAll("[data-reader-entry]").forEach((button) => button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.readerEntry);
    root.querySelectorAll(".reader-link").forEach((link) => link.classList.toggle("selected", link === button));
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  root.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.view)));
  root.querySelector("#chapter-search")?.addEventListener("input", (event) => {
    const query = event.currentTarget.value.trim().toLowerCase();
    root.querySelectorAll(".reader-group").forEach((group) => {
      let visible = 0;
      group.querySelectorAll(".reader-link").forEach((button) => {
        const entry = currentChapterId && findChapter(currentChapterId).entries.find((item) => item.id === button.dataset.readerEntry);
        const matches = !query || `${entry?.title || ""} ${entry?.text || ""}`.toLowerCase().includes(query);
        button.hidden = !matches;
        const note = document.getElementById(button.dataset.readerEntry);
        if (note) note.hidden = !matches;
        if (matches) visible += 1;
      });
      group.hidden = visible === 0;
    });
  });
  root.querySelectorAll("[data-toggle-bookmark]").forEach((button) => button.addEventListener("click", toggleBookmark));
  root.querySelectorAll("[data-complete]").forEach((button) => button.addEventListener("click", (event) => {
    const id = event.currentTarget.dataset.complete;
    const index = state.completed.indexOf(id);
    if (index >= 0) state.completed.splice(index, 1);
    else state.completed.push(id);
    persist();
    const isComplete = state.completed.includes(id);
    showNotice(isComplete ? "Marked complete" : "Marked incomplete");
    event.currentTarget.classList.toggle("button-complete", isComplete);
    event.currentTarget.classList.toggle("button-secondary", !isComplete);
    event.currentTarget.textContent = isComplete ? "✓ Completed" : "Mark complete";
    const link = [...root.querySelectorAll(".reader-link")].find((item) => item.dataset.readerEntry === id);
    if (link) {
      link.classList.toggle("is-done", isComplete);
      link.querySelector(".reader-marker").textContent = isComplete ? "✓" : "○";
    }
    const chapter = findChapter(currentChapterId);
    const percent = chapterPercent(chapter);
    root.querySelector("[data-chapter-percent]").textContent = `${percent}%`;
    root.querySelector("[data-chapter-progress]").style.width = `${percent}%`;
  }));
}

function navigate(view) {
  practice = null;
  if (view === "dashboard") renderDashboard();
  else if (view === "chapters") renderChapters();
  else if (view === "mcqs") renderMcqs();
  else if (view === "aptitude") renderAptitude();
  else if (view === "physics") renderPhysics();
  else if (view === "english") renderEnglish();
  else if (view === "tests") renderTests();
  else if (view === "bookmarks") renderBookmarks();
  else if (view === "progress") renderProgress();
}

function renderSearchMatches(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
    return [];
  }
  const matches = allEntries().filter((entry) => `${entry.chapter.title} ${entry.chapter.subtitle} ${entry.title} ${entry.section} ${entry.text}`.toLowerCase().includes(normalized)).slice(0, 8);
  const mcqMatches = allMcqs().filter((question) => `${question.level || "Class 12"} ${question.question} ${question.category} ${question.choices.map((choice) => choice.text).join(" ")}`.toLowerCase().includes(normalized)).slice(0, 4);
  const factMatches = data.mcqFacts.filter((question) => `${question.question} ${question.answerText} ${question.category}`.toLowerCase().includes(normalized)).slice(0, 4);
  const physicsTopicMatches = physicsChapters().flatMap((chapter) => chapter.topics.map((topic, index) => ({
    chapter,
    topic,
    topicId: physicsTopicId(chapter, index)
  }))).filter(({ chapter, topic }) => {
    const text = Array.isArray(topic.explanation) ? topic.explanation.join(" ")
      : typeof topic.contentHtml === "string" ? topic.contentHtml.replace(/<[^>]*>/g, " ")
        : `${topic.body} ${topic.points.join(" ")}`;
    const teacherText = topic.teacherGuide
      ? `${topic.teacherGuide.leadInHtml} ${topic.teacherGuide.questionHtml} ${topic.teacherGuide.answerHtml}`.replace(/<[^>]*>/g, " ")
      : "";
    return `${chapter.title} ${topic.title} ${text} ${teacherText}`.toLowerCase().includes(normalized);
  }).slice(0, 4);
  const physicsFormulaMatches = physicsChapters().flatMap((chapter) => chapter.formulas.map((formula, index) => ({
    chapter,
    formula,
    formulaId: `physics-formula-u${chapter.unit}-${index + 1}`
  }))).filter(({ chapter, formula }) => `${chapter.title} ${formula.name} ${formula.equation} ${formula.variables}`.toLowerCase().includes(normalized)).slice(0, 4);
  searchResults.innerHTML = matches.length || mcqMatches.length || factMatches.length || physicsTopicMatches.length || physicsFormulaMatches.length
    ? `${matches.map((entry) => `<button class="search-result" data-result-chapter="${entry.chapter.id}" data-result-entry="${entry.id}"><span class="result-kind">CH ${entry.chapter.number}</span><span><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(entry.chapter.title)}</small></span></button>`).join("")}${physicsTopicMatches.map(({ chapter, topic, topicId }) => `<button class="search-result" data-result-physics-topic="${topicId}" data-result-physics-chapter="${chapter.id}"><span class="result-kind">PHY ${chapter.unit}</span><span><strong>${escapeHtml(topic.title)}</strong><small>${escapeHtml(chapter.title)}</small></span></button>`).join("")}${physicsFormulaMatches.map(({ chapter, formula, formulaId }) => `<button class="search-result" data-result-physics-formula="${formulaId}"><span class="result-kind">FORMULA</span><span><strong>${escapeHtml(formula.name)}</strong><small>${escapeHtml(chapter.title)}</small></span></button>`).join("")}${mcqMatches.map((question) => `<button class="search-result" data-result-mcq="${question.id}"><span class="result-kind">MCQ</span><span><strong>${escapeHtml(question.question)}</strong><small>${escapeHtml(question.category)}</small></span></button>`).join("")}${factMatches.map((question) => `<button class="search-result" data-result-fact="${question.id}"><span class="result-kind">MCQ</span><span><strong>${escapeHtml(question.question)}</strong><small>${escapeHtml(question.category)} · quick recall</small></span></button>`).join("")}`
    : `<div class="search-empty">No notes or questions match “${escapeHtml(query)}”.</div>`;
  searchResults.hidden = false;
  searchResults.querySelectorAll("[data-result-chapter]").forEach((button) => button.addEventListener("click", () => {
    searchResults.hidden = true;
    searchInput.value = "";
    renderChapter(button.dataset.resultChapter, button.dataset.resultEntry);
  }));
  searchResults.querySelectorAll("[data-result-physics-topic]").forEach((button) => button.addEventListener("click", () => {
    searchResults.hidden = true;
    searchInput.value = "";
    renderPhysicsChapter(button.dataset.resultPhysicsChapter);
    requestAnimationFrame(() => document.getElementById(button.dataset.resultPhysicsTopic)?.scrollIntoView({ block: "start" }));
  }));
  searchResults.querySelectorAll("[data-result-physics-formula]").forEach((button) => button.addEventListener("click", () => {
    searchResults.hidden = true;
    searchInput.value = "";
    renderPhysicsFormulas();
    requestAnimationFrame(() => document.getElementById(button.dataset.resultPhysicsFormula)?.scrollIntoView({ block: "center" }));
  }));
  searchResults.querySelectorAll("[data-result-mcq]").forEach((button) => button.addEventListener("click", () => {
    searchResults.hidden = true;
    searchInput.value = "";
    const question = findMcq(button.dataset.resultMcq);
    const pool = question?.pool === "english" ? "english"
      : question?.pool === "physics" ? "physics"
        : question?.pool === "aptitude" ? "aptitude"
          : question?.pool === "book" ? "book" : "mcqs";
    const category = pool === "english" ? question?.category
      : pool === "physics" || pool === "mcqs" ? question?.chapterId
        : pool === "book" ? question?.unitId : null;
    startPractice("all", button.dataset.resultMcq, pool, category);
  }));
  searchResults.querySelectorAll("[data-result-fact]").forEach((button) => button.addEventListener("click", () => {
    searchResults.hidden = true;
    searchInput.value = "";
    renderMcqs();
    requestAnimationFrame(() => {
      const fact = document.getElementById(button.dataset.resultFact);
      if (fact) {
        fact.open = true;
        fact.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }));
  return matches;
}

searchInput.addEventListener("input", () => renderSearchMatches(searchInput.value));
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const first = searchResults.querySelector("[data-result-chapter], [data-result-physics-topic], [data-result-physics-formula], [data-result-mcq]");
    if (first) first.click();
  }
  if (event.key === "Escape") searchResults.hidden = true;
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".topbar-actions")) searchResults.hidden = true;
});

document.querySelectorAll(".nav-link").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.view)));
document.querySelector("#menu-button").addEventListener("click", () => {
  sidebar.classList.add("sidebar-open");
  scrim.classList.add("scrim-visible");
});
scrim.addEventListener("click", closeSidebar);
window.addEventListener("scroll", updateReaderScrollProgress, { passive: true });
function closeSidebar() {
  sidebar.classList.remove("sidebar-open");
  scrim.classList.remove("scrim-visible");
}

function applyTheme() {
  const pref = state.preferences?.theme || "system";
  const dark = pref === "dark" || (pref === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const button = document.querySelector("#theme-toggle");
  button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  button.innerHTML = dark
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/></svg>';
}
document.querySelector("#theme-toggle").addEventListener("click", () => {
  state.preferences = { ...state.preferences, theme: document.documentElement.dataset.theme === "dark" ? "light" : "dark" };
  persist();
  applyTheme();
});
document.querySelector("#search-kbd").textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";
document.addEventListener("keydown", (event) => {
  const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName);
  if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
  const letter = event.key.toUpperCase();
  const option = root.querySelector(`[data-option="${letter}"], [data-test-option="${letter}"]`);
  if (option && !option.disabled) option.click();
  else if (event.key === "Enter") root.querySelector("#check-answer:not(:disabled), #practice-next")?.click();
});

async function boot() {
  applyTheme();
  if (stateResult.error) showNotice(stateResult.error, true);
  try {
    data = await loadStudyContent();
    updateBookmarkCount();
    renderDashboard();
  } catch (error) {
    console.error("Could not initialize study content.", error);
    root.innerHTML = `<div class="empty-state"><p class="eyebrow">CONTENT ERROR</p><h1>Study notes could not be loaded.</h1><p>${escapeHtml(error.message)}</p><p>Open this project through a local web server so the browser can read the supplied study files.</p></div>`;
  }
}

boot();
