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
let data = { chapters: [], mcqs: [], mcqFacts: [], textbookMcqs: [], aptitudeMcqs: [], physics: [] };
let currentView = "dashboard";
let currentChapterId = null;
let currentEntryId = null;
let practice = null;
let activeTest = null;
let testTimer = null;
let noticeTimer = null;

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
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
const allMcqs = () => [...data.mcqs, ...data.textbookMcqs, ...data.aptitudeMcqs, ...physicsMcqs()];
const findMcq = (id) => allMcqs().find((question) => question.id === id);
const poolQuestions = (pool) => pool === "physics" ? physicsMcqs()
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
      <span class="chapter-row-text"><strong>${escapeHtml(chapter.title)}</strong><small>${escapeHtml(chapter.subtitle)}</small></span>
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
        ${recent ? `<h2>${escapeHtml(recent.title)}</h2><p>${escapeHtml(recent.chapter.title)} · ${escapeHtml(recent.section)}</p><button class="button button-primary" data-continue="${recent.chapter.id}" data-entry="${recent.id}">Continue reading <span>→</span></button>`
          : `<h2>Start with Chapter 1</h2><p>Your most recent topic will appear here so you can jump straight back in.</p><button class="button button-primary" data-open-chapter="chapter-1">Open Chapter 1 <span>→</span></button>`}
      </div>
      <div class="hero-ring">${ringSvg(overall, 132)}<div><strong>${overall}%</strong><small>notes covered</small></div></div>
    </section>
    <section class="quick-grid" aria-label="Quick actions">
      <button class="quick-tile" id="dash-quick">${tileIcon('<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>')}<strong>Quick revision</strong><small>${data.textbookMcqs.length} MCQs, all units</small></button>
      <button class="quick-tile" data-view="tests">${tileIcon('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 3h5"/>')}<strong>Timed test</strong><small>Simulate the exam</small></button>
      <button class="quick-tile" data-view="aptitude">${tileIcon('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>')}<strong>Aptitude</strong><small>${data.aptitudeMcqs.length} entry-test MCQs</small></button>
      <button class="quick-tile" data-view="physics">${tileIcon('<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8"/>')}<strong>Physics</strong><small>${physicsMcqs().length} Class 12 MCQs</small></button>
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
      <h2>${escapeHtml(chapter.title)}</h2><p class="chapter-subtitle">${escapeHtml(chapter.subtitle)}</p>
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
    root.innerHTML = `<div class="empty-state"><p class="eyebrow">CHAPTER ${chapter.number}</p><h1>${escapeHtml(chapter.title)}</h1><p>The supplied source could not be indexed into topics.</p></div>`;
    return;
  }
  const sections = [...new Set(entries.map((entry) => entry.section))];
  const sidebarItems = sections.map((section) => `<div class="reader-group"><span>${escapeHtml(section)}</span>${entries.filter((entry) => entry.section === section).map((entry) => `<button class="reader-link ${entry.id === initialEntry.id ? "selected" : ""} ${state.completed.includes(entry.id) ? "is-done" : ""}" data-reader-entry="${entry.id}"><span class="reader-marker">${state.completed.includes(entry.id) ? "✓" : "○"}</span><span>${escapeHtml(entry.title)}</span></button>`).join("")}</div>`).join("");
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
    return `<article class="note-entry ${isLongQuestion ? "note-entry-long" : ""}" id="${entry.id}" data-note-entry="${entry.id}" data-note-title="${escapeHtml(entry.title)}">
      <header class="note-entry-header"><div><div class="note-entry-meta"><span>${escapeHtml(entry.section)}</span>${entry.reference ? `<span class="note-reference">${escapeHtml(entry.reference)}</span>` : ""}</div><h2>${escapeHtml(entry.title)}</h2></div><button class="icon-button bookmark-button ${bookmarked ? "bookmarked" : ""}" data-toggle-bookmark="${entry.id}" aria-label="${bookmarked ? "Remove bookmark" : "Bookmark topic"}">${bookmarked ? "◆" : "◇"}</button></header>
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
      <div class="aptitude-card-actions"><button class="button button-secondary" data-aptitude-physics-chapter="${chapter.id}">Practice unit</button></div>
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
      <h2>${escapeHtml(topic.title)}</h2>${teachingLead}${explanation}${thinkAboutIt}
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
      <aside class="reader-sidebar"><span class="chapter-number">UNIT ${chapter.unit}</span><h2>${escapeHtml(chapter.title)}</h2><div class="reader-progress-label"><span>Topics completed</span><strong data-physics-chapter-percent>${progress.percent}%</strong></div><div class="progress-track"><span data-physics-chapter-progress style="width:${progress.percent}%"></span></div><div class="reader-topic-list">${topicLinks}</div><button class="text-button physics-sidebar-formulas" data-physics-formulas>Open formula library →</button></aside>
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
    pool === "aptitude" ? question.category === category
      : pool === "book" ? question.unitId === category
        : question.chapterId === category
  ));
  const latest = getLatestAttempts();
  let questions = all;
  if (mode === "incorrect") questions = all.filter((question) => incorrectQuestionIds(pool).includes(question.id));
  if (mode === "bookmarked") questions = all.filter((question) => state.bookmarks.includes(question.id));
  if (mode === "unanswered") questions = all.filter((question) => !latest.has(question.id));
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
  updateNav(practice.pool === "physics" ? "physics"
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
  const backLabel = practice.pool === "physics" ? "Physics"
    : practice.pool === "physics-aptitude" || practice.pool === "aptitude" ? "aptitude"
      : practice.pool === "physics-book" || practice.pool === "mcqs" || practice.pool === "book" ? "chapter MCQs" : "practice tests";
  const practiceLabel = practice.pool === "physics" ? "CLASS 12 PHYSICS "
    : practice.pool === "physics-aptitude" ? "PHYSICS APTITUDE "
      : practice.pool === "physics-book" ? "PHYSICS TEXTBOOK MCQ "
        : practice.pool === "aptitude" ? "CLASS 12 ENTRY-TEST "
          : practice.pool === "book" || practice.pool === "mcqs" ? "CHAPTER MCQ " : "";
  root.innerHTML = `<div class="practice-shell"><button class="back-link" id="practice-back">← Back to ${backLabel}</button><div class="practice-heading"><div><p class="eyebrow">${practiceLabel}${escapeHtml(practice.mode === "all" ? "PRACTICE MODE" : `${practice.mode.toUpperCase()} REVIEW`)}</p><h1>Question ${practice.index + 1}<span class="muted"> of ${practice.questions.length}</span></h1></div><div class="question-progress"><span class="question-progress-label">Progress</span>${Math.round((practice.index + 1) / practice.questions.length * 100)}%<div class="progress-track"><span style="width:${Math.round((practice.index + 1) / practice.questions.length * 100)}%"></span></div></div></div>
      <div class="practice-grid"><aside class="question-map">${practice.questions.map((item, index) => `<button class="question-map-item ${index === practice.index ? "current" : ""} ${getLatestAttempts().get(item.id)?.correct === true ? "was-correct" : getLatestAttempts().get(item.id)?.correct === false ? "was-wrong" : ""}" data-practice-index="${index}">${String(index + 1).padStart(2, "0")}</button>`).join("")}</aside>
      <article class="mcq-card"><div class="mcq-meta"><span>${escapeHtml(question.category)}${question.type ? ` · ${escapeHtml(question.type)} · ${escapeHtml(question.difficulty)}` : ""}</span>${question.pool === "physics" ? "" : `<button class="bookmark-inline ${bookmarked ? "bookmarked" : ""}" data-toggle-bookmark="${question.id}">${bookmarked ? "◆ Saved" : "◇ Save question"}</button>`}</div><h2>${escapeHtml(question.question)}</h2><div class="option-list">${options}</div>
      ${question.sourceHref ? `<p class="textbook-question-source"><a href="${escapeHtml(question.sourceHref)}" target="_blank" rel="noreferrer">Open this page in the textbook ↗</a></p>` : ""}
      ${practice.checked ? `<div class="feedback-box ${question.answer ? (practice.selected === question.answer ? "feedback-correct" : "feedback-wrong") : ""}"><strong>${question.answer ? (practice.selected === question.answer ? "Correct" : "Not quite") : "Answer unavailable"}</strong><p>${question.answer ? (practice.selected === question.answer ? "That matches the answer key." : `Correct answer: ${escapeHtml(correctLabel)}.`) : "An answer is not available for this question yet."}</p>${question.explanation ? `<p>${escapeHtml(question.explanation)}</p>` : ""}</div>` : ""}
      <div class="mcq-footer">${latest ? `<span class="muted">Previous attempt: ${latest.correct ? "correct" : "incorrect"}</span>` : "<span></span>"}<div><button class="button button-secondary" id="practice-prev" ${practice.index === 0 ? "disabled" : ""}>← Previous</button>${!practice.checked ? `<button class="button button-secondary" id="practice-skip">${practice.index === practice.questions.length - 1 ? "Finish &amp; see results" : "Skip →"}</button><button class="button button-primary" id="check-answer" ${practice.selected ? "" : "disabled"}>${question.answer ? "Check answer" : "Check key availability"}</button>` : `<button class="button button-primary" id="practice-next">${practice.index === practice.questions.length - 1 ? "Finish review" : "Next question"} <span>→</span></button>`}</div></div></article></div></div>`;
  document.querySelector("#practice-back").addEventListener("click", () => {
    const pool = practice.pool;
    practice = null;
    if (pool === "physics") renderPhysics();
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
      state.attempts.push({ questionId: question.id, selected: practice.selected, correct, date: Date.now(), mode: "practice" });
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
  if (pool === "physics") renderPhysics();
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
  updateNav(session.pool === "physics" ? "physics"
    : session.pool === "physics-aptitude" || session.pool === "aptitude" ? "aptitude"
      : session.pool === "tests" ? "tests" : "mcqs");
  root.innerHTML = `<div class="result-shell"><div class="result-badge">${percent}%</div><p class="eyebrow">Set complete</p>
    <h1>${correct === rows.length ? "Perfect score." : `You got ${correct} of ${rows.length} right.`}</h1>
    <p class="muted">${wrong ? `${wrong} answer${wrong === 1 ? " was" : "s were"} wrong — review them below.` : skipped ? `${skipped} question${skipped === 1 ? " was" : "s were"} skipped.` : "Every answer was correct."}</p>
    <div class="result-stats"><div><span>Correct</span><strong class="correct-text">${correct}</strong></div><div><span>Wrong</span><strong class="wrong-text">${wrong}</strong></div><div><span>Skipped</span><strong>${skipped}</strong></div></div>
    <div class="result-actions">${retryable ? '<button class="button button-primary" id="retry-missed">Retry wrong &amp; skipped</button>' : ""}<button class="button button-secondary" id="summary-done">Back to ${session.pool === "physics" ? "Physics" : session.pool === "physics-aptitude" || session.pool === "aptitude" ? "aptitude" : "chapter MCQs"}</button></div>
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
  const questions = poolQuestions(pool).filter((question) => !category || question.category === category);
  if (!questions.length) {
    showNotice("There are no keyed questions in this test set.");
    return;
  }
  activeTest = {
    pool,
    category,
    title: pool === "aptitude" ? (category || "Class 12 entry-test questions") : "Computer Science chapter MCQs",
    questions,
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
  updateNav(activeTest.pool === "aptitude" ? "aptitude" : "tests");
  const question = activeTest.questions[activeTest.index];
  const selected = activeTest.answers[question.id];
  const percentage = Math.round(Object.keys(activeTest.answers).length / activeTest.questions.length * 100);
  root.innerHTML = `<div class="test-shell"><div class="test-topline"><button class="back-link" id="exit-test">← Exit test</button><div class="test-clock"><span class="status-dot"></span><span id="test-timer">${formatTime(activeTest.endsAt - Date.now())}</span></div></div>
    <div class="practice-heading"><div><p class="eyebrow">${escapeHtml(activeTest.pool === "aptitude" ? `CLASS 12 · ${activeTest.title.toUpperCase()}` : "CHAPTER MCQS · TIMED TEST")}</p><h1>Question ${activeTest.index + 1}<span class="muted"> / ${activeTest.questions.length}</span></h1></div><div class="question-progress">${percentage}% answered<div class="progress-track"><span style="width:${percentage}%"></span></div></div></div>
    <div class="practice-grid"><aside class="question-map">${activeTest.questions.map((item, index) => `<button class="question-map-item ${index === activeTest.index ? "current" : ""} ${activeTest.answers[item.id] ? "was-correct" : ""} ${activeTest.marked.includes(item.id) ? "is-marked" : ""}" data-test-index="${index}">${String(index + 1).padStart(2, "0")}</button>`).join("")}</aside>
    <article class="mcq-card"><div class="mcq-meta"><span>${escapeHtml(question.category)}</span><button class="bookmark-inline ${activeTest.marked.includes(question.id) ? "bookmarked" : ""}" id="mark-for-review">${activeTest.marked.includes(question.id) ? "◆ Marked for review" : "◇ Mark for review"}</button></div><h2>${escapeHtml(question.question)}</h2><div class="option-list">${question.choices.map((choice) => `<button class="answer-option ${selected === choice.label ? "selected" : ""}" data-test-option="${choice.label}"><span class="option-key">${choice.label}</span><span>${escapeHtml(choice.text)}</span></button>`).join("")}</div>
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
  clearInterval(testTimer);
  testTimer = null;
  activeTest = null;
  renderTests();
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
    questionIds: activeTest.questions.map((question) => question.id),
    answers: { ...activeTest.answers }
  };
  state.tests.push(record);
  state.attempts.push(...activeTest.questions.filter((question) => activeTest.answers[question.id]).map((question) => ({
    questionId: question.id,
    selected: activeTest.answers[question.id],
    correct: activeTest.answers[question.id] === question.answer,
    date: Date.now(),
    mode: "test"
  })));
  activeTest = null;
  persist();
  renderTestResult(record, autoSubmitted);
}

function renderTestResult(record, autoSubmitted) {
  updateNav("tests");
  const accuracy = Math.round(record.score / record.total * 100);
  const questions = (record.questionIds || []).map(findMcq).filter(Boolean);
  root.innerHTML = `<div class="result-shell"><div class="result-badge">${accuracy}%</div><p class="eyebrow">${autoSubmitted ? "TIME EXPIRED" : "TEST SUBMITTED"}</p><h1>Test complete.</h1><p class="muted">${escapeHtml(record.title || "Test")}: your answers have been saved on this device.</p><div class="result-stats"><div><span>SCORE</span><strong>${record.score}<small> / ${record.total}</small></strong></div><div><span>ANSWERED</span><strong>${record.attempted}<small> / ${record.total}</small></strong></div><div><span>ACCURACY</span><strong>${accuracy}<small>%</small></strong></div></div><div class="result-actions"><button class="button button-primary" id="review-test">Review answers</button><button class="button button-secondary" id="back-tests">Back to tests</button></div><div class="result-review" id="result-review" hidden>${questions.map((question, index) => {
    const selected = record.answers[question.id];
    const answer = question.choices.find((choice) => choice.label === question.answer)?.text || question.answer;
    return `<div class="result-review-row"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(question.question)}</strong><small>${selected ? `Your answer: ${escapeHtml(selected)} · ` : "Not answered · "}Correct answer: ${escapeHtml(answer)}</small></div><b class="${selected === question.answer ? "correct-text" : "wrong-text"}">${selected === question.answer ? "Correct" : "Review"}</b></div>`;
  }).join("")}</div></div>`;
  document.querySelector("#review-test").addEventListener("click", () => {
    const review = document.querySelector("#result-review");
    review.hidden = !review.hidden;
    document.querySelector("#review-test").textContent = review.hidden ? "Review answers" : "Hide answers";
  });
  document.querySelector("#back-tests").addEventListener("click", renderTests);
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
    const pool = question?.pool === "aptitude" ? "aptitude" : question?.pool === "book" ? "book" : "mcqs";
    const category = pool === "mcqs" ? question?.chapterId : pool === "book" ? question?.unitId : null;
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
    const pool = question?.pool === "physics" ? "physics"
      : question?.pool === "aptitude" ? "aptitude"
        : question?.pool === "book" ? "book" : "mcqs";
    const category = pool === "physics" || pool === "mcqs" ? question?.chapterId : pool === "book" ? question?.unitId : null;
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
