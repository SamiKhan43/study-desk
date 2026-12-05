const SOURCES = {
  units: "./data/extracted/chapters-1-3-extracted.txt",
  chapter4: "./data/source/chapter-notes/chapter-4-notes.html",
  chapter5: "./data/source/chapter-notes/chapter-5-notes.md",
  aptitude: "./data/source/aptitude-mcq-bank.md",
  textbookMcqs: "./data/extracted/textbook-mcqs.json"
};

const CHAPTERS = [
  {
    id: "chapter-1",
    number: 1,
    title: "Computer Systems",
    subtitle: "Human-Computer Interaction",
    description: "HCI, interface design, accessibility, evaluation and prototyping.",
    source: "chapter-1-3-notes.pdf",
    sourceHref: "./data/source/chapter-notes/chapter-1-3-notes.pdf#page=34"
  },
  {
    id: "chapter-2",
    number: 2,
    title: "Computational Thinking and Algorithms",
    subtitle: "Algorithms & Data Structures",
    description: "Algorithm design, trace tables, efficiency and data structures.",
    source: "chapter-1-3-notes.pdf",
    sourceHref: "./data/source/chapter-notes/chapter-1-3-notes.pdf#page=44"
  },
  {
    id: "chapter-3",
    number: 3,
    title: "Programming Fundamentals",
    subtitle: "Python",
    description: "Python collections, functions, scope, exceptions and file handling.",
    source: "chapter-1-3-notes.pdf",
    sourceHref: "./data/source/chapter-notes/chapter-1-3-notes.pdf#page=55"
  },
  {
    id: "chapter-4",
    number: 4,
    title: "Data and Analysis",
    subtitle: "Data Analysis",
    description: "Databases, Pandas, visualization and statistical measures.",
    source: "chapter-4-notes.html",
    sourceHref: "./data/source/chapter-notes/chapter-4-notes.html"
  },
  {
    id: "chapter-5",
    number: 5,
    title: "Application and Impacts of Computing",
    subtitle: "AI, Security & Collaboration",
    description: "Machine learning, neural networks, security and digital collaboration.",
    source: "chapter-5-notes.md",
    sourceHref: "./data/source/chapter-notes/chapter-5-notes.md"
  }
];

async function fetchText(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load study material (${response.status}): ${path}`);
  return response.text();
}

async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load study material (${response.status}): ${path}`);
  return response.json();
}

function parseTextbookMcqs(bank) {
  if (!Array.isArray(bank?.units)) throw new Error("The textbook MCQ bank must contain a units list.");
  return bank.units.flatMap((unit) => {
    if (!Array.isArray(unit.questions)) {
      throw new Error(`The textbook MCQ bank has no question list for Unit ${unit.unitNumber}.`);
    }
    return unit.questions.map((question) => {
      if (!question.question || !Array.isArray(question.choices) || question.choices.length !== 4 ||
        question.choices.some((choice) => typeof choice !== "string" || !choice.trim())) {
        throw new Error(`Textbook MCQ ${unit.unitNumber}.${question.number} must have a question and four options.`);
      }
      return {
        id: `textbook-unit-${unit.unitNumber}-${question.number}`,
        pool: "book",
        unitId: `textbook-unit-${unit.unitNumber}`,
        unitNumber: unit.unitNumber,
        category: `Unit ${unit.unitNumber}: ${unit.title}`,
        question: question.question,
        choices: question.choices.map((text, index) => ({ label: "ABCD"[index], text })),
        answer: question.answer || null,
        explanation: null,
        source: "Textbook exercise",
        sourceHref: `${unit.source}#page=${question.sourcePage}`,
        sourcePage: question.sourcePage
      };
    });
  });
}

function cleanPdfText(value) {
  return value
    .replace(/\f/g, "\n")
    .replace(/Page\s+\d+\s+of\s+66/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseUnits(rawText) {
  const text = cleanPdfText(rawText);
  const starts = [...text.matchAll(/^UNIT\s+([1-3]):\s*(.+)$/gm)];
  const units = new Map();
  const mcqs = [];
  const mcqFacts = [];
  for (let index = 0; index < starts.length; index += 1) {
    const match = starts[index];
    const end = starts[index + 1]?.index ?? text.length;
    const unitNumber = Number(match[1]);
    if (units.has(unitNumber)) continue;
    const content = text.slice(match.index, end);
    const sections = [...content.matchAll(/^\s*([1-3][A-D])\.\s+(Short questions with answers|Long questions with answers|Important MCQs|Important definitions)[^\n]*/gm)];
    const entries = [];

    for (let sectionIndex = 0; sectionIndex < sections.length; sectionIndex += 1) {
      const section = sections[sectionIndex];
      const sectionEnd = sections[sectionIndex + 1]?.index ?? content.length;
      const sectionText = content.slice(section.index + section[0].length, sectionEnd).trim();
      const sectionType = section[2].startsWith("Short") ? "Short question"
        : section[2].startsWith("Long") ? "Long question"
          : section[2] === "Important MCQs" ? "MCQ facts" : "Definitions";
      const chapter = CHAPTERS.find((item) => item.number === unitNumber);
      if (sectionType === "MCQ facts") {
        const parsed = parseUnitMcqs(sectionText, chapter);
        mcqs.push(...parsed.mcqs);
        mcqFacts.push(...parsed.facts);
        continue;
      }
      const questionText = sectionType === "Long question"
        ? sectionText.replace(/([^\n])\s+(L\d+\.\s+)/g, "$1\n$2")
        : sectionText;
      const questions = [...questionText.matchAll(/^(Q|L)(\d+)\.\s*(.*)$/gm)];
      const priorityMarkers = [...questionText.matchAll(/^[ \t]*Priority\s+([ABC])[ \t]*$/gm)];

      if (questions.length) {
        questions.forEach((question, questionIndex) => {
          const priority = priorityMarkers
            .filter((marker) => marker.index < question.index)
            .at(-1)?.[1];
          if (sectionType === "Long question" && priority === "C") return;
          const questionEnd = questions[questionIndex + 1]?.index ?? questionText.length;
          const block = questionText.slice(question.index, questionEnd).trim();
          const lines = block.split("\n");
          const marker = question[1];
          const number = question[2];
          let rawTitle = lines[0].replace(/^(?:Q|L)\d+\.\s*/, "").trim();
          let bodyStart = 1;
          if (marker === "L") {
            while (bodyStart < lines.length && lines[bodyStart].trim() && !isLongAnswerStart(lines[bodyStart].trim()) && !hasQuestionReference(rawTitle)) {
              rawTitle += ` ${lines[bodyStart].trim()}`;
              bodyStart += 1;
            }
            if (hasQuestionReference(rawTitle) && !/\([^)]*\)\s*$/.test(rawTitle)) {
              while (bodyStart < lines.length && lines[bodyStart].trim() && !isLongAnswerStart(lines[bodyStart].trim())) {
                rawTitle += ` ${lines[bodyStart].trim()}`;
                bodyStart += 1;
              }
            }
            while (bodyStart < lines.length && !lines[bodyStart].trim()) bodyStart += 1;
          }
          if (/\(textbook$/i.test(rawTitle) && lines[bodyStart]?.trim() === "exercise)") {
            rawTitle += ` ${lines[1].trim()}`;
            bodyStart += 1;
          }
          const referenceMatch = rawTitle.match(/\(((?:appears in (?:the )?model paper|model paper|textbook exercise|extension of (?:the )?model paper)[^)]*)\)?$/i);
          const title = rawTitle.replace(/\s+\((?:appears in (?:the )?model paper|model paper|textbook exercise|extension of (?:the )?model paper)[^)]*\)?$/i, "").trim();
          const bodyLines = lines.slice(bodyStart)
            .filter((line) => line.trim() !== "exercise)")
            .filter((line) => !/^\s*Priority\s+[ABC]\b(?:\s*[–-].*)?$/i.test(line));
          let reference = referenceMatch?.[1] || null;
          const bodyReferenceIndex = bodyLines.findIndex((line) => line.trim());
          const bodyReference = bodyReferenceIndex >= 0
            ? bodyLines[bodyReferenceIndex].trim().match(/^\(((?:appears in (?:the )?model paper|model paper|textbook exercise|extension of (?:the )?model paper)[^)]*)\)$/i)
            : null;
          if (bodyReference) {
            reference = bodyReference[1];
            bodyLines.splice(bodyReferenceIndex, 1);
          }
          const body = bodyLines.join("\n").trim();
          if (!title) return;
          entries.push({
            id: `c${unitNumber}-${section[1].toLowerCase()}-${marker.toLowerCase()}${number}`,
            section: sectionType,
            title: `${marker}${number}. ${title}`,
            text: cleanPdfText(body),
            html: pdfTextToHtml(body),
            reference
          });
        });
      } else if (sectionText) {
        entries.push({
          id: `c${unitNumber}-${section[1].toLowerCase()}`,
          section: sectionType,
          title: sectionType,
          text: cleanPdfText(sectionText)
        });
      }
    }

    const chapter = CHAPTERS.find((item) => item.number === unitNumber);
    if (chapter) units.set(unitNumber, { ...chapter, entries });
  }
  return { units, mcqs, mcqFacts };
}

function hasQuestionReference(title) {
  return /\((?:appears in (?:the )?model paper|model paper|textbook exercise|extension of (?:the )?model paper)\b/i.test(title);
}

function isLongAnswerStart(line) {
  return /^(?:Introduction\b|Note:|Write the introduction\b|Stages of the cycle\b|Main characteristics\b|Types and applications\b|Comparison of\b|Conclusion\b|Definition and role\b|Common growth rates\b|Repetitions and conditions\b|Scalability\b|Trace tables\b|Stepwise reasoning\b|Refinement for (?:clarity|efficiency)\b|Types of files\b|Opening a file\b|Modes of file handling\b|Methods of the file object\b|Error handling\b|Components of a function\b|Types of functions\b|Functions with return values\b|Scope\b|Importance\b|(?:1\.\s*Evaluation|2\.\s*Testing)\b|Evaluation methods\b|Testing methods\b|Example\b)/i.test(line);
}

function parseUnitMcqs(sectionText, chapter) {
  const mcqs = [];
  const facts = [];
  let header = "";
  let current = null;
  let questionStart = -1;
  let optionsStart = -1;
  let answerStart = -1;
  let skippingNote = false;
  const finish = () => {
    if (!current || !chapter) return;
    const question = current.question.join(" ").replace(/\s+/g, " ").trim();
    const optionText = current.options.join(" ").replace(/\s+/g, " ").trim();
    const answerText = current.answer.join(" ").replace(/\s+/g, " ").trim();
    if (!question || !answerText) return;
    const optionStarts = [...optionText.matchAll(/(?:^|\s)([A-D])\)\s*/g)];
    const choices = optionStarts.map((option, index) => {
      const start = option.index + option[0].length;
      const end = optionStarts[index + 1]?.index ?? optionText.length;
      return { label: option[1], text: optionText.slice(start, end).trim() };
    });
    const answer = answerText.match(/\b([A-D])\b/)?.[1] || null;
    const item = {
      id: `${chapter.id}-mcq-${current.number}`,
      chapterId: chapter.id,
      number: Number(current.number),
      category: chapter.title,
      question,
      choices,
      answer,
      answerText,
      explanation: null,
      source: chapter.source
    };
    if (choices.length === 4 && answer) mcqs.push(item);
    else facts.push({ ...item, choices: [] });
  };

  for (const line of sectionText.split(/\r?\n/)) {
    if (line.includes("Question") && line.includes("Answer")) {
      finish();
      current = null;
      header = line;
      questionStart = header.indexOf("Question");
      optionsStart = header.indexOf("Options");
      answerStart = header.indexOf("Answer");
      continue;
    }
    if (/^[ \t]*Page\s+\d+\s+of\s+\d+/i.test(line)) continue;
    if (skippingNote) {
      if (line.includes(")")) skippingNote = false;
      continue;
    }
    if (/^[ \t]*\(/.test(line)) {
      skippingNote = !line.includes(")");
      continue;
    }
    const rowStart = line.match(/^[ \t]*(\d{1,2})[ \t]{2,}/);
    if (rowStart) {
      finish();
      current = { number: rowStart[1], question: [], options: [], answer: [] };
    }
    if (!current || !header) continue;
    const questionEnd = optionsStart >= 0 ? optionsStart : answerStart;
    const questionPart = line.slice(questionStart, questionEnd).trim();
    const optionPart = optionsStart >= 0 ? line.slice(optionsStart, answerStart).trim() : "";
    const answerPart = line.slice(answerStart).trim();
    if (questionPart) current.question.push(questionPart);
    if (optionPart) current.options.push(optionPart);
    if (answerPart) current.answer.push(answerPart);
  }
  finish();
  return { mcqs, facts };
}

function pdfTextToHtml(text) {
  const flowMatch = text.match(/Diagram\s*\(flow\):([\s\S]*?)(?=\n\s*Conclusion\.|$)/i);
  if (flowMatch) {
    const flowLines = flowMatch[1].split(/\r?\n/).map((line) => line.trim())
      .filter((line) => line && !/^[+^|]/.test(line));
    const steps = flowLines.join(" ").split(/\s*->\s*/).map((step) => step.trim()).filter(Boolean);
    if (steps.length > 1) {
      const before = text.slice(0, flowMatch.index);
      const after = text.slice(flowMatch.index + flowMatch[0].length);
      const repeat = /repeat if needed/i.test(flowMatch[1]);
      return `${pdfTextToHtml(before)}${flowDiagramMarkup("Prototype development life cycle", steps, repeat)}${pdfTextToHtml(after)}`;
    }
  }
  const linkedListMatch = text.match(/HEAD\s*->\s*(?:\d+\s*->\s*)+NULL/i);
  if (linkedListMatch) {
    const before = text.slice(0, linkedListMatch.index);
    const after = text.slice(linkedListMatch.index + linkedListMatch[0].length);
    const nodes = linkedListMatch[0].split(/\s*->\s*/).map((node) => node.trim());
    return `${pdfTextToHtml(before)}${linkedListDiagramMarkup(nodes)}${pdfTextToHtml(after)}`;
  }
  // Some expanded exam answers use Markdown for code, tables and emphasis.
  // Render those blocks with the same safe Markdown formatter used by Chapter 5.
  if (/\x60\x60\x60|\*\*|^\s*\|.*\|\s*$/m.test(text)) {
    return markdownToHtml(text);
  }
  const headingNames = "(?:Introduction|Conclusion|Main characteristics|Types and applications|Stages of the cycle(?:\\s*\\([^)]*\\))?|1\\.\\s*Evaluation|2\\.\\s*Testing|Definition and role|Common growth rates|Repetitions and conditions|Scalability|Trace tables|Stepwise reasoning|Refinement for clarity|Refinement for efficiency|Types of files|Opening a file|Modes of file handling|Methods of the file object|Error handling|Components of a function|Types of functions|Functions with return values|Scope|Importance(?: of [A-Za-z ]+)?|Evaluation methods|Testing methods|Example)";
  const preparedText = text.replace(new RegExp(`^([ \\t]*)(${headingNames})[.:][ \\t]*(.*)$`, "gim"), (_match, indent, heading, rest) => `${indent}${heading}\n\n${rest}`);
  const cleanLines = preparedText.replace(/\f/g, "\n").split("\n").filter((line) => !/^\s*Page\s+\d+\s+of\s+\d+/i.test(line));
  const blocks = [];
  let paragraph = [];
  const flushParagraph = () => {
    const lines = paragraph.map((line) => line.trim()).filter(Boolean);
    if (lines.length && lines.every(isPdfCodeLine)) {
      const indent = Math.min(...paragraph.filter((line) => line.trim()).map((line) => line.match(/^[ \t]*/)[0].length));
      const code = paragraph.map((line) => line.slice(indent)).join("\n").trim();
      blocks.push(`<pre><code>${escapeHtml(code)}</code></pre>`);
      paragraph = [];
      return;
    }
    const listItems = [];
    let currentItem = null;
    const beforeList = [];
    for (const line of lines) {
      const numbered = line.match(/^\d+\.\s+(.+)$/);
      if (numbered) {
        currentItem = numbered[1];
        listItems.push(currentItem);
      } else if (currentItem !== null) {
        listItems[listItems.length - 1] += ` ${line}`;
      } else {
        beforeList.push(line);
      }
    }
    const clean = (value) => escapeHtml(value.replace(/-\s+/g, "-"));
    const content = beforeList.join(" ");
    if (content) blocks.push(`<p>${clean(content)}</p>`);
    if (listItems.length) blocks.push(`<ol>${listItems.map((item) => `<li>${clean(item)}</li>`).join("")}</ol>`);
    paragraph = [];
  };
  for (let index = 0; index < cleanLines.length;) {
    if (!cleanLines[index].trim()) {
      const next = cleanLines.slice(index + 1).find((line) => line.trim());
      if (paragraph.some((line) => line.trim()) && paragraph.filter((line) => line.trim()).every(isPdfCodeLine) && next && isPdfCodeLine(next)) {
        paragraph.push("");
        index += 1;
        continue;
      }
      flushParagraph();
      index += 1;
      continue;
    }
    if (isPdfSectionHeading(cleanLines[index].trim())) {
      flushParagraph();
      const heading = cleanLines[index].trim();
      const level = /^(?:Evaluation methods|Testing methods|Example)\b/i.test(heading) ? "h4" : "h3";
      blocks.push(`<${level}>${escapeHtml(heading)}</${level}>`);
      index += 1;
      continue;
    }
    const cells = splitAlignedColumns(cleanLines[index]);
    if (cells?.length === 2) {
      const rows = [];
      let end = index;
      while (end < cleanLines.length) {
        if (!cleanLines[end].trim()) {
          let next = end + 1;
          while (next < cleanLines.length && !cleanLines[next].trim()) next += 1;
          if (splitAlignedColumns(cleanLines[next] || "")?.length !== 2) break;
          end = next;
        }
        const rowLines = [];
        while (end < cleanLines.length && cleanLines[end].trim()) {
          const row = splitAlignedColumns(cleanLines[end]);
          if (!row || row.length !== 2) break;
          rowLines.push(row);
          end += 1;
        }
        if (!rowLines.length) break;
        rows.push(rowLines[0].map((_, column) => rowLines.map((row) => row[column]).join(" ")));
        if (end < cleanLines.length && !cleanLines[end].trim()) {
          let next = end + 1;
          while (next < cleanLines.length && !cleanLines[next].trim()) next += 1;
          if (splitAlignedColumns(cleanLines[next] || "")?.length === 2) end = next;
          else break;
        }
      }
      if (rows.length >= 3) {
        flushParagraph();
        blocks.push(`<div class="table-wrap"><table class="comparison-table"><thead><tr>${rows[0].map((cell) => `<th>${escapeHtml(cell)}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        index = end;
        continue;
      }
      paragraph.push(cleanLines[index]);
      index += 1;
      continue;
    }
    paragraph.push(cleanLines[index]);
    index += 1;
  }
  flushParagraph();
  return blocks.join("");
}

function isPdfSectionHeading(line) {
  const headingNames = /^(?:Introduction|Conclusion|Main characteristics|Types and applications|Stages of the cycle(?:\s*\([^)]*\))?|1\.\s*Evaluation|2\.\s*Testing|Definition and role|Common growth rates|Repetitions and conditions|Scalability|Trace tables|Stepwise reasoning|Refinement for clarity|Refinement for efficiency|Types of files|Opening a file|Modes of file handling|Methods of the file object|Error handling|Components of a function|Types of functions|Functions with return values|Scope|Importance(?: of [A-Za-z ]+)?|Evaluation methods|Testing methods|Example)$/i;
  return headingNames.test(line);
}

function flowDiagramMarkup(title, steps, repeat) {
  const flow = steps.map((step, index) => `<div class="diagram-step"><span>STEP ${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(step)}</strong></div>${index < steps.length - 1 ? '<span class="diagram-arrow" aria-hidden="true">→</span>' : ""}`).join("");
  return `<figure class="study-diagram"><figcaption><span>BOARD DIAGRAM</span><strong>${escapeHtml(title)}</strong></figcaption><div class="diagram-flow">${flow}</div>${repeat ? '<p class="diagram-note">↶ Repeat the cycle if needed.</p>' : ""}</figure>`;
}

function linkedListDiagramMarkup(nodes) {
  const flow = nodes.map((node, index) => {
    const item = index === 0 || index === nodes.length - 1
      ? `<span class="diagram-terminal">${escapeHtml(node)}</span>`
      : `<span class="linked-node"><small>DATA</small><strong>${escapeHtml(node)}</strong><small>next</small></span>`;
    return `${item}${index < nodes.length - 1 ? '<span class="diagram-arrow" aria-hidden="true">→</span>' : ""}`;
  }).join("");
  return `<figure class="study-diagram linked-list-diagram"><figcaption><span>BOARD DIAGRAM</span><strong>Linked-list example</strong></figcaption><div class="diagram-flow">${flow}</div></figure>`;
}

function splitAlignedColumns(line) {
  const cells = line.trim().split(/[ \t]{3,}/).map((cell) => cell.trim()).filter(Boolean);
  return cells.length === 2 ? cells : null;
}

function isPdfCodeLine(line) {
  const value = line.trim();
  return /^(?:#|(?:if|elif|else|for|while|def|try|except|with|return|print|input|import|from|class)\b|[A-Za-z_]\w*(?:(?:\.\w+)|(?:\[[^\]]+\]))*\s*(?:=|\+=|-=|\())/.test(value);
}

function plainTextFromHtml(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent.replace(/\s+/g, " ").trim();
}

function safeHtml(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const allowed = new Set(["P", "BR", "STRONG", "B", "EM", "I", "U", "UL", "OL", "LI", "CODE", "PRE", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "H3", "H4", "BLOCKQUOTE", "DIV", "SPAN"]);
  const cleanNode = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        if (!allowed.has(child.tagName)) {
          child.replaceWith(...child.childNodes);
          continue;
        }
        [...child.attributes].forEach((attribute) => child.removeAttribute(attribute.name));
        cleanNode(child);
      } else if (child.nodeType !== Node.TEXT_NODE) {
        child.remove();
      }
    }
  };
  cleanNode(doc.body);
  return doc.body.innerHTML;
}

function parseChapter4(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const entries = [];
  let nextId = 0;
  for (const section of doc.querySelectorAll("main .section")) {
    const sectionTitle = section.querySelector("h2")?.textContent.trim() || "Notes";
    const questions = [...section.querySelectorAll(".question")];
    if (questions.length) {
      const introduction = [...section.children]
        .filter((child) => child.tagName === "P")
        .map((child) => child.outerHTML).join("");
      if (introduction.trim()) {
        entries.push({
          id: `c4-${++nextId}`,
          section: sectionTitle,
          title: `${sectionTitle} — overview`,
          html: safeHtml(introduction),
          text: plainTextFromHtml(introduction)
        });
      }
      questions.forEach((question) => {
        const title = question.querySelector("h3")?.textContent.trim();
        if (!title) return;
        const label = question.querySelector(".label")?.textContent.trim() || sectionTitle;
        const answer = question.querySelector(".answer");
        const answerContent = answer && /long question/i.test(label)
          ? formatLongAnswerHierarchy(answer)
          : answer?.innerHTML || "";
        let answerHtml = safeHtml(answerContent);
        if (/long question/i.test(label) && /data analysis.*steps/i.test(title) && answer) {
          const steps = [...answer.querySelectorAll("strong")]
            .map((item) => item.textContent.trim().match(/^\d+\.\s*(.+)$/)?.[1])
            .filter(Boolean);
          if (steps.length > 1) answerHtml += flowDiagramMarkup("Data analysis process", steps, false);
        }
        entries.push({
          id: `c4-${++nextId}`,
          section: label,
          title,
          html: answerHtml,
          text: answer?.textContent.replace(/\s+/g, " ").trim() || ""
        });
      });
    } else {
      const fragment = [...section.children]
        .filter((child) => child.tagName !== "H2" && child.tagName !== "P")
        .map((child) => child.outerHTML).join("");
      if (fragment.trim()) {
        entries.push({
          id: `c4-${++nextId}`,
          section: sectionTitle,
          title: sectionTitle,
          html: safeHtml(fragment),
          text: plainTextFromHtml(fragment)
        });
      }
    }
  }
  return { ...CHAPTERS[3], entries };
}

function formatLongAnswerHierarchy(answer) {
  const content = answer.cloneNode(true);
  content.querySelectorAll("h4").forEach((heading) => {
    const mainHeading = answer.ownerDocument.createElement("h3");
    mainHeading.textContent = heading.textContent;
    heading.replaceWith(mainHeading);
  });
  content.querySelectorAll("strong").forEach((item) => {
    if (!/^\d+\.\s/.test(item.textContent.trim()) || item.closest("li")) return;
    const innerHeading = answer.ownerDocument.createElement("h4");
    innerHeading.textContent = item.textContent.trim();
    item.replaceWith(innerHeading);
    let next = innerHeading.nextSibling;
    while (next?.nodeType === Node.TEXT_NODE && !next.textContent.trim()) {
      const afterWhitespace = next.nextSibling;
      next.remove();
      next = afterWhitespace;
    }
    if (next?.nodeName === "BR") next.remove();
  });
  return content.innerHTML;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

export function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const blocks = [];
  let paragraph = [];
  let list = [];
  let code = null;
  const flushParagraph = () => {
    if (paragraph.length) {
      const text = paragraph.join(" ").trim();
      if (text) blocks.push(`<p>${inlineMarkdown(text)}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      blocks.push(`<ul>${list.map((line) => `<li>${inlineMarkdown(line)}</li>`).join("")}</ul>`);
      list = [];
    }
  };
  for (let index = 0; index < lines.length;) {
    const line = lines[index];
    if (line.startsWith("```")) {
      flushParagraph();
      flushList();
      if (code === null) code = [];
      else {
        blocks.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        code = null;
      }
      index += 1;
      continue;
    }
    if (code !== null) {
      code.push(line);
      index += 1;
      continue;
    }
    const tableRow = line.trim().startsWith("|") && line.trim().endsWith("|");
    if (tableRow) {
      flushParagraph();
      flushList();
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith("|") && lines[index].trim().endsWith("|")) {
        const cells = lines[index].trim().slice(1, -1).split("|").map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        index += 1;
      }
      const header = rows.shift() || [];
      blocks.push(`<div class="table-wrap"><table><thead><tr>${header.map((cell) => `<th>${inlineMarkdown(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      const level = Math.min(heading[1].length + 1, 6);
      blocks.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      index += 1;
    } else if (/^\s*[-*]\s+/.test(line)) {
      flushParagraph();
      list.push(line.replace(/^\s*[-*]\s+/, ""));
      index += 1;
    } else if (/^\s*\d+\.\s+/.test(line)) {
      flushParagraph();
      list.push(line.replace(/^\s*\d+\.\s+/, ""));
      index += 1;
    } else if (!line.trim()) {
      flushParagraph();
      flushList();
      index += 1;
    } else {
      paragraph.push(line.trim());
      index += 1;
    }
  }
  if (code !== null) blocks.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
  flushParagraph();
  flushList();
  return blocks.join("");
}

function inlineMarkdown(text) {
  let value = escapeHtml(text);
  value = value.replace(/`([^`]+)`/g, "<code>$1</code>");
  value = value.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  value = value.replace(/\*(.+?)\*/g, "<em>$1</em>");
  return value;
}

function parseChapter5(markdown) {
  const entries = [];
  const headings = [...markdown.matchAll(/^#{1,2}\s+(.+)$/gm)];
  let section = "Chapter notes";
  for (let index = 0; index < headings.length; index += 1) {
    const heading = headings[index];
    if (heading[0].startsWith("# PART 1:")) section = "Short question";
    else if (heading[0].startsWith("# PART 2:")) section = "Long question";
    else if (heading[0].startsWith("# PART 3:")) section = "Chapter notes";
    if (!heading[0].startsWith("## ")) continue;
    const next = headings[index + 1]?.index ?? markdown.length;
    const block = markdown.slice(heading.index + heading[0].length, next).trim();
    const title = heading[1].trim();
    const id = `c5-${entries.length + 1}`;
    let html = markdownToHtml(block);
    if (/Neural Networks\?/i.test(title) && /basic structure/i.test(title)) {
      const layers = [...block.matchAll(/^\d+\.\s+\*\*(Input|Hidden|Output) Layer:\*\*/gm)]
        .map((layer) => `${layer[1]} Layer`);
      if (layers.length === 3) html += flowDiagramMarkup("Neural network layers", layers, false);
    }
    entries.push({
      id,
      section: title.startsWith("Q") ? section : "Chapter notes",
      title,
      html,
      text: block.replace(/```[\s\S]*?```/g, " ").replace(/[#*`|]/g, " ").replace(/\s+/g, " ").trim()
    });
  }

  const topLevelParts = [...markdown.matchAll(/^# PART (5|6):\s*(.+)$/gm)];
  topLevelParts.forEach((part, index) => {
    const end = topLevelParts[index + 1]?.index ?? markdown.length;
    const block = markdown.slice(part.index + part[0].length, end).trim();
    entries.push({
      id: `c5-part-${part[1]}`,
      section: "Chapter notes",
      title: part[2].trim(),
      html: markdownToHtml(block),
      text: block.replace(/```[\s\S]*?```/g, " ").replace(/[#*`|]/g, " ").replace(/\s+/g, " ").trim()
    });
  });

  return { ...CHAPTERS[4], entries };
}

function parseChapter5Mcqs(markdown) {
  const section = markdown.match(/^# PART 4: MULTIPLE-CHOICE QUESTIONS \(MCQs\)([\s\S]*?)(?=^# PART 5:)/m)?.[1];
  if (!section) return [];
  const starts = [...section.matchAll(/^\*\*(\d+)\.\s*(.+?)\*\*\s*$/gm)];
  return starts.map((match, index) => {
    const end = starts[index + 1]?.index ?? section.length;
    const block = section.slice(match.index + match[0].length, end);
    const choices = [...block.matchAll(/^\s*([A-D])\.\s*(.+?)\s*$/gm)].map((option) => ({
      label: option[1],
      text: option[2].trim()
    }));
    const answerMatch = block.match(/^\s*\*\*Answer:\s*([A-D])\.\s*(.+?)\*\*\s*$/m);
    return {
      id: `chapter-5-mcq-${match[1]}`,
      chapterId: "chapter-5",
      number: Number(match[1]),
      category: Number(match[1]) <= 10 ? "AI & Machine Learning" : Number(match[1]) <= 21 ? "Security & Privacy" : "Digital Collaboration",
      question: match[2].trim(),
      choices,
      answer: answerMatch ? answerMatch[1] : null,
      explanation: null,
      source: "Chapter 5 notes"
    };
  }).filter((question) => question.choices.length === 4);
}

function parseAptitudeMcqs(markdown) {
  const result = [];
  let unitNumber = null;
  let category = "Mixed Test";
  for (const line of markdown.split(/\r?\n/)) {
    const unitHeading = line.match(/^# UNIT (\d+):\s*(.+)$/);
    if (unitHeading) {
      unitNumber = Number(unitHeading[1]);
      category = `Unit ${unitNumber}: ${unitHeading[2].trim()}`;
      continue;
    }
    if (/^# MIXED TEST\b/.test(line)) {
      unitNumber = null;
      category = "Mixed Test";
      continue;
    }
    const questionMatch = line.match(/^\*\*(\d+)\.\*\*\s+(.+?)\s+\*\*Ans:\s*([A-D])\*\*\s*$/);
    if (!questionMatch) continue;

    const body = questionMatch[2];
    const options = [...body.matchAll(/(?:^|\s)([A-D])\)\s*/g)];
    if (options.length !== 4 || options.map((option) => option[1]).join("") !== "ABCD") continue;
    const question = body.slice(0, options[0].index).trim();
    const choices = options.map((option, index) => {
      const start = option.index + option[0].length;
      const end = options[index + 1]?.index ?? body.length;
      return { label: option[1], text: body.slice(start, end).trim() };
    });
    if (!question || choices.some((choice) => !choice.text)) continue;
    const mixed = unitNumber === null;
    result.push({
      id: mixed
        ? `aptitude-mixed-${questionMatch[1]}`
        : `aptitude-unit-${unitNumber}-${questionMatch[1]}`,
      pool: "aptitude",
      level: "Class 12",
      category,
      question,
      choices,
      answer: questionMatch[3],
      explanation: null,
      source: "Computer Science Entry Test MCQ Bank (Units 1–6).md"
    });
  }
  return result;
}

export async function loadStudyContent() {
  const [unitText, chapter4Html, chapter5Markdown, aptitudeMarkdown, textbookMcqBank] = await Promise.all([
    fetchText(SOURCES.units),
    fetchText(SOURCES.chapter4),
    fetchText(SOURCES.chapter5),
    fetchText(SOURCES.aptitude),
    fetchJson(SOURCES.textbookMcqs)
  ]);
  const { units, mcqs: unitMcqs, mcqFacts } = parseUnits(unitText);
  const chapter5Mcqs = parseChapter5Mcqs(chapter5Markdown);
  const textbookMcqs = parseTextbookMcqs(textbookMcqBank);
  const chapters = [
    units.get(1),
    units.get(2),
    units.get(3),
    parseChapter4(chapter4Html),
    parseChapter5(chapter5Markdown)
  ].filter(Boolean);
  return {
    chapters,
    mcqs: [...unitMcqs, ...chapter5Mcqs],
    mcqFacts,
    textbookMcqs,
    aptitudeMcqs: parseAptitudeMcqs(aptitudeMarkdown)
  };
}
