const SOURCES = {
  chapter1: "./data/source/chapter-notes/chapter-1-notes.md",
  chapter2: "./data/source/chapter-notes/chapter-2-notes.md",
  chapter3: "./data/source/chapter-notes/chapter-3-notes.md",
  chapter4: "./data/source/chapter-notes/chapter-4-notes.md",
  chapter5: "./data/source/chapter-notes/chapter-5-notes.md",
  chapter6: "./data/source/chapter-notes/chapter-6-notes.md",
  chapter7: "./data/source/chapter-notes/chapter-7-notes.md",
  aptitude: [
    ...Array.from({ length: 6 }, (_, index) => `./data/source/aptitude/computer-science-unit-${index + 1}.md`),
    "./data/source/aptitude/computer-science-ned-number-systems-digital-logic.md",
    "./data/source/aptitude/computer-science-mixed-test.md"
  ],
  physicsAptitude: Array.from({ length: 14 }, (_, index) => `./data/source/aptitude/physics-unit-${index + 15}.md`),
  textbookMcqs: "./data/extracted/textbook-mcqs.json",
  physics: "./data/physics/class-12.json",
  physicsTeacherGuides: "./data/physics/teacher-guides.json",
  englishVocabulary: "./data/english/vocabulary.json",
  englishVocabularySet2: "./data/english/vocabulary-set-2.json",
  englishModules: "./data/english/modules.json",
  englishPrepositionGuide: "./data/english/preposition-cheat-sheet.md",
  englishActivePassiveGuide: "./data/english/active-passive-cheat-sheet.md",
  physicsLessons: Array.from({ length: 9 }, (_, index) => `./data/physics/lessons/unit-${index + 20}.md`),
  physicsUnit18Revision: "./data/physics/revision/unit-18-magnetic-fields.md",
  physicsUnit19Revision: "./data/physics/revision/unit-19-electromagnetic-induction.md"
};

const CHAPTERS = [
  {
    id: "chapter-1",
    number: 1,
    title: "Computer Systems",
    subtitle: "Human-Computer Interaction",
    description: "HCI, interface design, accessibility, evaluation and prototyping.",
    source: "chapter-1-notes.md",
    sourceHref: "./data/source/chapter-notes/chapter-1-notes.md"
  },
  {
    id: "chapter-2",
    number: 2,
    title: "Computational Thinking and Algorithms",
    subtitle: "Algorithms & Data Structures",
    description: "Algorithm design, trace tables, efficiency and data structures.",
    source: "chapter-2-notes.md",
    sourceHref: "./data/source/chapter-notes/chapter-2-notes.md"
  },
  {
    id: "chapter-3",
    number: 3,
    title: "Programming Fundamentals",
    subtitle: "Python",
    description: "Python collections, functions, scope, exceptions and file handling.",
    source: "chapter-3-notes.md",
    sourceHref: "./data/source/chapter-notes/chapter-3-notes.md"
  },
  {
    id: "chapter-4",
    number: 4,
    title: "Data and Analysis",
    subtitle: "Data Analysis",
    description: "Databases, Pandas, visualization and statistical measures.",
    source: "chapter-4-notes.md",
    sourceHref: "./data/source/chapter-notes/chapter-4-notes.md"
  },
  {
    id: "chapter-5",
    number: 5,
    title: "Application and Impacts of Computing",
    subtitle: "AI, Security & Collaboration",
    description: "Machine learning, neural networks, security and digital collaboration.",
    source: "chapter-5-notes.md",
    sourceHref: "./data/source/chapter-notes/chapter-5-notes.md"
  },
  {
    id: "chapter-6",
    number: 6,
    title: "Entrepreneurship in the Digital Age",
    subtitle: "Digital Entrepreneurship",
    description: "Business ideas, prototypes, MVPs and early users.",
    source: "Unit-6-Entrepreneurship-in-the-Digital-Age.pdf",
    sourceHref: "./data/source/textbooks/Unit-6-Entrepreneurship-in-the-Digital-Age.pdf"
  },
  {
    id: "chapter-7",
    number: 7,
    title: "Number Systems and Digital Logic",
    subtitle: "NED BSCS 2027 Preparation",
    description: "Number conversions, binary arithmetic, logic gates, Boolean algebra, adders, encoders and Karnaugh maps.",
    source: "NED BSCS 2027 digital logic notes",
    sourceHref: "./data/source/chapter-notes/chapter-7-notes.md"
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
  const starts = [...text.matchAll(/^#?\s*UNIT\s+([1-3]):\s*(.+)$/gm)];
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

function parseChapter4(markdown) {
  const entries = [];
  const headings = [...markdown.matchAll(/^#{1,2}\s+(.+)$/gm)];
  const topLevelSections = headings.filter((heading) => /^# Section [A-E]:/.test(heading[0]));
  for (let sectionIndex = 0; sectionIndex < topLevelSections.length; sectionIndex += 1) {
    const sectionHeading = topLevelSections[sectionIndex];
    const sectionEnd = topLevelSections[sectionIndex + 1]?.index ?? markdown.length;
    const sectionTitle = sectionHeading[1].trim();
    const sectionBlock = markdown.slice(sectionHeading.index + sectionHeading[0].length, sectionEnd).trim();
    if (sectionTitle.startsWith("Section E:")) {
      entries.push({
        id: `c4-${entries.length + 1}`,
        section: sectionTitle,
        title: sectionTitle,
        html: markdownToHtml(sectionBlock),
        text: sectionBlock.replace(/```[\s\S]*?```/g, " ").replace(/[#*`|]/g, " ").replace(/\s+/g, " ").trim()
      });
      continue;
    }

    const subsectionHeadings = [...sectionBlock.matchAll(/^##\s+(.+)$/gm)];
    subsectionHeadings.forEach((heading, index) => {
      const end = subsectionHeadings[index + 1]?.index ?? sectionBlock.length;
      const block = sectionBlock.slice(heading.index + heading[0].length, end).trim();
      const headingTitle = heading[1].trim();
      const question = headingTitle.match(/^(Short Question|Long Question|Practical|Numerical)\s+\d+:\s*(.+)$/);
      const isOverview = headingTitle === "Overview";
      const title = question?.[2] || headingTitle;
      const section = question ? headingTitle.match(/^(Short Question|Long Question|Practical|Numerical)\s+\d+/)[0] : sectionTitle;
      const renderedBlock = block.replace(/^####\s+/gm, "## ");
      let html = markdownToHtml(renderedBlock);
      if (/long question/i.test(section) && /data analysis.*steps/i.test(title)) {
        const stepsBlock = block.match(/^#### Steps of Data Analysis\s*([\s\S]*?)(?=^#### )/m)?.[1] || "";
        const steps = [...stepsBlock.matchAll(/^\d+\.\s+(.+)$/gm)].map((step) => step[1].replace(/\*\*/g, "").trim());
        if (steps.length > 1) html += flowDiagramMarkup("Data analysis process", steps, false);
      }
      entries.push({
        id: `c4-${entries.length + 1}`,
        section,
        title: isOverview ? "Overview" : title.replace(/^.*?\s+(?:—|–|-)\s+/, "").trim(),
        html,
        text: block.replace(/```[\s\S]*?```/g, " ").replace(/[#*`|]/g, " ").replace(/\s+/g, " ").trim()
      });
    });
  }
  return { ...CHAPTERS[3], entries };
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

function parseChapter6(markdown) {
  const entries = [];
  const headings = [...markdown.matchAll(/^#{1,2}\s+(.+)$/gm)];
  let partNumber = 0;
  for (let index = 0; index < headings.length; index += 1) {
    const heading = headings[index];
    if (heading[0].startsWith("# PART ")) {
      partNumber = Number(heading[1].match(/^PART (\d+):/)?.[1]);
    }
    if (!heading[0].startsWith("## ") || partNumber > 4) continue;
    const next = headings[index + 1]?.index ?? markdown.length;
    const block = markdown.slice(heading.index + heading[0].length, next).trim();
    const title = heading[1].trim();
    const section = partNumber === 1 ? "Short question"
      : partNumber === 2 ? "Long question"
        : partNumber === 4 ? "Important differences" : "Chapter notes";
    entries.push({
      id: `c6-${entries.length + 1}`,
      section,
      title,
      html: markdownToHtml(block),
      text: block.replace(/```[\s\S]*?```/g, " ").replace(/[#*`|]/g, " ").replace(/\s+/g, " ").trim()
    });
  }

  for (const partNumber of [6, 7]) {
    const part = markdown.match(new RegExp(`^# PART ${partNumber}:\\s*(.+)$`, "m"));
    if (!part) continue;
    const start = part.index + part[0].length;
    const nextPart = markdown.slice(start).match(/^# PART \d+:/m);
    const end = nextPart ? start + nextPart.index : markdown.length;
    const block = markdown.slice(start, end).trim();
    entries.push({
      id: `c6-part-${partNumber}`,
      section: "Chapter notes",
      title: part[1].trim(),
      html: markdownToHtml(block),
      text: block.replace(/```[\s\S]*?```/g, " ").replace(/[#*`|]/g, " ").replace(/\s+/g, " ").trim()
    });
  }
  return { ...CHAPTERS[5], entries };
}

function parseChapter7(markdown) {
  const entries = [];
  const headings = [...markdown.matchAll(/^#{1,2}\s+(.+)$/gm)];
  let section = "Study roadmap";
  for (let index = 0; index < headings.length; index += 1) {
    const heading = headings[index];
    if (/^# PART [A-H]\b/.test(heading[0])) {
      section = heading[1].trim();
    }
    if (/^# (?:Study Roadmap|FINAL PREPARATION CHECKLIST)\b/.test(heading[0])) {
      section = heading[1].trim();
    }
    if (!heading[0].startsWith("## ")) continue;
    const next = headings[index + 1]?.index ?? markdown.length;
    const block = markdown.slice(heading.index + heading[0].length, next).trim();
    const title = heading[1].trim();
    let html = markdownToHtml(block);
    if (/Universal Gates|NAND Gate|NOR Gate|XOR Gate|XNOR Gate/i.test(title)) {
      html += flowDiagramMarkup("Gate reminder", ["Input A", "Logic gate", "Output"], false);
    }
    if (/Half Adder|Full Adder/i.test(title)) {
      html += flowDiagramMarkup(title, ["Input bits", "Logic circuit", "Sum + Carry"], false);
    }
    if (/Karnaugh Map|Multiplexer|Decoder|Encoder/i.test(title)) {
      html += flowDiagramMarkup(title, ["Binary inputs", "Selection / grouping", "Required output"], false);
    }
    entries.push({
      id: `c7-${entries.length + 1}`,
      section,
      title,
      html,
      text: block.replace(/```[\s\S]*?```/g, " ").replace(/[#*`|]/g, " ").replace(/\s+/g, " ").trim()
    });
  }
  return { ...CHAPTERS[6], entries };
}

function parseChapter6Mcqs(markdown) {
  const section = markdown.match(/^# PART 5: MULTIPLE-CHOICE QUESTIONS \(MCQs\)([\s\S]*?)(?=^# PART 6:)/m)?.[1];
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
      id: `chapter-6-mcq-${match[1]}`,
      chapterId: "chapter-6",
      number: Number(match[1]),
      category: "Entrepreneurship in the Digital Age",
      question: match[2].trim(),
      choices,
      answer: answerMatch ? answerMatch[1] : null,
      explanation: null,
      source: "Chapter 6 notes"
    };
  }).filter((question) => question.choices.length === 4);
}

function parseAptitudeMcqs(markdowns) {
  const result = [];
  let unitNumber = null;
  let category = "Mixed Test";
  for (const markdown of markdowns) {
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
  }
  return result;
}

function parsePhysicsAptitudeMcqs(markdowns) {
  const questionsByUnit = new Map();
  const questionIds = new Set();
  for (const markdown of markdowns) {
    const unitMatch = markdown.match(/^# Physics Unit (\d+):/);
    if (!unitMatch) throw new Error("A Physics aptitude Markdown file must start with its unit heading.");
    const unit = Number(unitMatch[1]);
    if (questionsByUnit.has(unit)) throw new Error(`Duplicate Physics aptitude file for Unit ${unit}.`);
    const declaredUnit = markdown.match(/^- Unit: (\d+)$/m);
    if (Number(declaredUnit?.[1]) !== unit) throw new Error(`Physics aptitude file for Unit ${unit} has a mismatched unit field.`);
    const sections = [...markdown.matchAll(/^## `([^`]+)`\s*$/gm)];
    if (!sections.length) {
      if (!/The \d+ Chapter \d+ MCQs are maintained in `data\/physics\/class-12\.json`\./.test(markdown)) {
        throw new Error(`Physics aptitude file for Unit ${unit} has no questions.`);
      }
      questionsByUnit.set(unit, []);
      continue;
    }
    const questions = sections.map((section, index) => {
      const end = sections[index + 1]?.index ?? markdown.length;
      const body = markdown.slice(section.index + section[0].length, end);
      const field = (name) => body.match(new RegExp(`^- ${name}: (.*)$`, "m"))?.[1]?.trim() || "";
      const choices = [..."ABCD"].map((label) => field(label));
      const id = section[1];
      const question = {
        id,
        type: field("Type"),
        difficulty: field("Difficulty"),
        question: field("Question"),
        choices,
        answer: field("Answer"),
        explanation: field("Explanation")
      };
      const source = field("Source");
      if (source) question.source = source;
      if (!id || questionIds.has(id) || !question.type || !question.difficulty || !question.question ||
        choices.some((choice) => !choice) || !["A", "B", "C", "D"].includes(question.answer) ||
        !question.explanation) {
        throw new Error(`Physics aptitude question ${id || `in Unit ${unit}`} is incomplete or has a duplicate ID.`);
      }
      questionIds.add(id);
      return question;
    });
    questionsByUnit.set(unit, questions);
  }
  return questionsByUnit;
}

function parsePhysicsBank(bank) {
  if (!Array.isArray(bank?.chapters) || !bank.chapters.length) {
    throw new Error("The Physics bank must contain a chapters list.");
  }
  const chapterIds = new Set();
  const questionIds = new Set();
  return bank.chapters.map((chapter) => {
    if (!Number.isInteger(chapter.unit) || !chapter.title || !Array.isArray(chapter.topics) ||
      !chapter.topics.length || chapter.topics.some((topic) => {
        const hasDetailedExplanation = Array.isArray(topic.explanation) && topic.explanation.length &&
          topic.explanation.every((paragraph) => typeof paragraph === "string" && paragraph.trim());
        const hasOverview = topic.body && Array.isArray(topic.points) && topic.points.length;
        return !topic.title || (!hasDetailedExplanation && !hasOverview);
      }) ||
      !Array.isArray(chapter.formulas) || !chapter.formulas.length || chapter.formulas.some((formula) =>
        !formula.name || !formula.equation || !formula.variables) ||
      !Array.isArray(chapter.questions) || !chapter.questions.length) {
      throw new Error("Every Physics chapter must include a unit, title, topics, formulas and questions.");
    }
    const chapterId = `physics-unit-${chapter.unit}`;
    if (chapterIds.has(chapterId)) throw new Error(`Duplicate Physics chapter: Unit ${chapter.unit}.`);
    chapterIds.add(chapterId);
    const questions = chapter.questions.map((question) => {
      const validChoiceCount = question.choices?.length === 2 || question.choices?.length === 4;
      if (!question.id || questionIds.has(question.id) || !question.question ||
        !Array.isArray(question.choices) || !validChoiceCount ||
        question.choices.some((choice) => typeof choice !== "string" || !choice.trim()) ||
        !["A", "B", "C", "D"].includes(question.answer) ||
        typeof question.explanation !== "string" || !question.explanation.trim()) {
        throw new Error(`Physics question ${question.id || `in Unit ${chapter.unit}`} must have a unique ID, two or four choices, a keyed answer and an explanation.`);
      }
      if (question.choices.length === 2 && !["A", "B"].includes(question.answer)) {
        throw new Error(`Physics question ${question.id} has a keyed answer outside its two choices.`);
      }
      questionIds.add(question.id);
      return {
        ...question,
        pool: "physics",
        chapterId,
        category: `Unit ${chapter.unit}: ${chapter.title}`,
        choices: question.choices.map((text, index) => ({ label: "ABCD"[index], text }))
      };
    });
    return { ...chapter, id: chapterId, questions };
  });
}

function parsePhysicsLesson(markdown) {
  const headings = [...markdown.matchAll(/^##\s+(.+)$/gm)];
  const sections = headings.map((heading, index) => ({
    title: heading[1].trim(),
    content: markdown.slice(
      heading.index + heading[0].length,
      headings[index + 1]?.index ?? markdown.length
    ).trim()
  }));
  const section = (title) => sections.find((item) => item.title.toLowerCase() === title)?.content || "";
  const topics = sections.filter((item) => /^\d+\.\d+(?:\.\d+)?\b/.test(item.title));
  if (!topics.length || !section("chapter introduction") || !section("learning objectives")) {
    throw new Error("A Physics lesson must include an introduction, learning objectives and numbered topics.");
  }
  return {
    introductionHtml: markdownToHtml(section("chapter introduction")),
    learningObjectivesHtml: markdownToHtml(section("learning objectives")),
    summaryHtml: markdownToHtml(section("chapter summary")),
    formulaSheetHtml: markdownToHtml(section("formula sheet")),
    commonMistakesHtml: markdownToHtml(section("common mistakes")),
    nedFocusHtml: markdownToHtml(section("ned entry-test focus")),
    topics: topics.map((topic) => ({
      title: topic.title.replace(/^\d+\.\d+(?:\.\d+)?(?:\s*[–—-]\s*\d+\.\d+(?:\.\d+)?)?\s*[—–:-]?\s*/, ""),
      contentHtml: markdownToHtml(topic.content)
    }))
  };
}

function englishChoiceList(correct, distractors, answerIndex) {
  const options = distractors.slice(0, 3);
  options.splice(answerIndex, 0, correct);
  return {
    choices: options.map((text, index) => ({ label: "ABCD"[index], text })),
    answer: "ABCD"[answerIndex]
  };
}

function distinctDistractors(items, field, correct, startIndex) {
  const selected = [];
  for (let offset = 0; offset < items.length && selected.length < 3; offset += 1) {
    const value = items[(startIndex + offset) % items.length][field];
    if (value !== correct && !selected.includes(value)) selected.push(value);
  }
  if (selected.length !== 3) throw new Error(`English question bank has too few distinct ${field} choices.`);
  return selected;
}

function parseEnglishContent(vocabularyBank, vocabularySet2, moduleBank, topicQuestionBanks) {
  const words = vocabularyBank?.words;
  const set2Chapters = vocabularySet2?.chapters;
  const set2WordGroupsValid = Array.isArray(set2Chapters) && set2Chapters.every((chapter) =>
    chapter && Array.isArray(chapter.words) && chapter.words.every((word) => word && typeof word.word === "string"));
  const set2Words = set2WordGroupsValid
    ? set2Chapters.flatMap((chapter) => chapter.words.map((word, index) => ({
      ...word,
      id: `set-2-${word.word.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      number: (chapter.number - 1) * 10 + index + 1,
      chapterNumber: chapter.number,
      explanation: `Connect it with its synonym, ${word.synonym}, and antonym, ${word.antonym}.`,
      exampleSource: "Vocabulary Path Set 2"
    })))
    : [];
  const modules = moduleBank?.modules;
  if (!Array.isArray(words) || words.length !== 120 ||
    words.some((word, index) => !word.id || word.number !== index + 1 || !word.word ||
      !word.meaning || !word.explanation || !word.synonym || !word.antonym || !word.example)) {
    throw new Error("English vocabulary must contain all 120 complete, ordered source words.");
  }
  if (!Array.isArray(vocabularyBank.story?.chapters) || vocabularyBank.story.chapters.length !== 7 ||
    vocabularyBank.story.chapters.some((chapter, index) =>
      chapter.number !== index + 1 || !chapter.title || !Array.isArray(chapter.paragraphs) || !chapter.paragraphs.length)) {
    throw new Error("The English vocabulary source must include all seven story chapters.");
  }
  if (!Array.isArray(vocabularyBank.comprehension) || vocabularyBank.comprehension.length !== 15 ||
    !Array.isArray(vocabularyBank.confusedPairs) || !vocabularyBank.confusedPairs.length) {
    throw new Error("The English vocabulary source must include its comprehension quiz and confused-word pairs.");
  }
  if (vocabularySet2?.id !== "set-2" || !Array.isArray(set2Chapters) || set2Chapters.length !== 3 ||
    set2Chapters.some((chapter, index) =>
      !chapter || chapter.number !== index + 1 || !chapter.title || !Array.isArray(chapter.words) || chapter.words.length !== 10) ||
    !set2WordGroupsValid ||
    set2Words.length !== 30 || set2Words.some((word) =>
      !word.id || !word.word || !word.meaning || !word.synonym || !word.antonym || !word.example) ||
    new Set(set2Words.map((word) => word.id)).size !== 30 ||
    !Array.isArray(vocabularySet2.story?.chapters) || vocabularySet2.story.chapters.length !== 3 ||
    vocabularySet2.story.chapters.some((chapter, index) =>
      chapter.number !== index + 1 || !chapter.title || !Array.isArray(chapter.paragraphs) || !chapter.paragraphs.length) ||
    !Array.isArray(vocabularySet2.comprehension) || vocabularySet2.comprehension.length !== 10) {
    throw new Error("Vocabulary Path Set 2 must contain 30 words, three story chapters, and ten comprehension questions.");
  }
  const requiredModules = ["vocabulary", "grammar", "sentence-structure", "reading-comprehension", "verbal-ability", "english-usage"];
  if (!Array.isArray(modules) || modules.length !== requiredModules.length ||
    requiredModules.some((id) => !modules.some((module) => module.id === id))) {
    throw new Error("English learning content must provide all six required modules.");
  }
  if (!Array.isArray(topicQuestionBanks)) {
    throw new Error("English topic question banks must be provided as a list.");
  }
  const questions = [];
  const addQuestion = (question, module, topic, index) => {
    if (!question.id || !question.question || !Array.isArray(question.choices) ||
      question.choices.length !== 4 || question.choices.some((choice) => !String(choice).trim()) ||
      !["A", "B", "C", "D"].includes(question.answer) || !question.explanation) {
      throw new Error(`English question ${question.id || "without an ID"} must have four choices, a keyed answer, and an explanation.`);
    }
    questions.push({
      ...question,
      id: `english-${question.id}`,
      pool: "english",
      level: "NED English Aptitude",
      moduleId: module.id,
      moduleTitle: module.title,
      topicId: topic.id,
      topicTitle: topic.title,
      category: question.category || `English: ${module.title} / ${topic.title}`,
      choices: question.choices.map((choice, choiceIndex) => ({
        label: "ABCD"[choiceIndex],
        text: typeof choice === "string" ? choice : choice.text
      }))
    });
  };
  const moduleById = new Map(modules.map((module) => [module.id, module]));
  const topicById = new Map();
  for (const module of modules) {
    if (!module.id || !module.title || !Array.isArray(module.topics) || !module.topics.length) {
      throw new Error("Each English module must provide topics and learning material.");
    }
    for (const topic of module.topics) {
      if (!topic.id || !topic.title || !topic.lesson) {
        throw new Error(`English module ${module.title} has an incomplete topic.`);
      }
      if (topic.revisionGuide &&
        (!topic.revisionGuide.title || !Array.isArray(topic.revisionGuide.sections) ||
          topic.revisionGuide.sections.some((section) =>
            !section.title || !Array.isArray(section.headers) || section.headers.length !== 2 ||
            section.headers.some((header) => typeof header !== "string" || !header) ||
            !Array.isArray(section.rows) || section.rows.some((row) =>
              !Array.isArray(row) || row.length !== 2 || row.some((cell) => typeof cell !== "string" || !cell))))) {
        throw new Error(`English revision guide for ${module.title} / ${topic.title} is malformed.`);
      }
      topicById.set(`${module.id}:${topic.id}`, topic);
    }
  }
  const loadedTopicBanks = new Set();
  for (const bank of topicQuestionBanks) {
    const bankKey = `${bank.moduleId}:${bank.topicId}`;
    const module = moduleById.get(bank.moduleId);
    const topic = topicById.get(bankKey);
    if (!module || !topic || !Array.isArray(bank.questions)) {
      throw new Error(`English topic question bank ${bankKey} is malformed or refers to an unknown topic.`);
    }
    if (loadedTopicBanks.has(bankKey)) {
      throw new Error(`English topic question bank ${bankKey} was loaded more than once.`);
    }
    loadedTopicBanks.add(bankKey);
    for (const question of bank.questions) {
      if (question.topicId !== topic.id) {
        throw new Error(`English question ${question.id || "without an ID"} is in the wrong topic bank.`);
      }
      const normalized = { ...question };
      if (module.passage) normalized.passage = module.passage;
      addQuestion(normalized, module, topic, questions.length);
    }
  }
  if (loadedTopicBanks.size !== topicById.size) {
    const missingTopic = [...topicById.keys()].find((key) => !loadedTopicBanks.has(key));
    throw new Error(`English topic question bank ${missingTopic} is missing.`);
  }
  const vocabularyModule = moduleById.get("vocabulary");
  const vocabularyTopics = new Map(vocabularyModule.topics.map((topic) => [topic.id, topic]));
  const meaningTopic = vocabularyTopics.get("word-meanings");
  const synonymTopic = vocabularyTopics.get("synonyms");
  const antonymTopic = vocabularyTopics.get("antonyms");
  const contextTopic = vocabularyTopics.get("contextual-vocabulary");
  const sentenceTopic = vocabularyTopics.get("sentence-completion");
  const confusedTopic = vocabularyTopics.get("commonly-confused");
  const comprehensionTopic = vocabularyTopics.get("vocabulary-comprehension");
  if (!meaningTopic || !synonymTopic || !antonymTopic || !contextTopic || !sentenceTopic || !confusedTopic || !comprehensionTopic) {
    throw new Error("Vocabulary module is missing a required practice topic.");
  }
  const wordById = new Map(words.map((word) => [word.id, word]));
  const answerFor = (correct, distractors, index) => englishChoiceList(correct, distractors, index % 4);
  for (const [index, word] of words.entries()) {
    for (const [suffix, topic, field, prompt] of [
      ["meaning", meaningTopic, "meaning", `What does “${word.word}” mean?`],
      ["synonym", synonymTopic, "synonym", `Choose the closest synonym for “${word.word}”.`],
      ["antonym", antonymTopic, "antonym", `Choose the antonym of “${word.word}”.`]
    ]) {
      const options = answerFor(word[field], distinctDistractors(words, field, word[field], index * 7 + suffix.length), index + suffix.length);
      addQuestion({
        id: `vocab-${suffix}-${word.id}`,
        wordId: word.id,
        question: prompt,
        choices: options.choices.map((choice) => choice.text),
        answer: options.answer,
        explanation: `${word.word} means “${word.meaning}.” Its synonym is ${word.synonym}; its antonym is ${word.antonym}.`
      }, vocabularyModule, topic, questions.length);
    }
    const sentence = word.example.replace(new RegExp(word.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "_____");
    const sentenceOptions = answerFor(word.word, distinctDistractors(words, "word", word.word, index * 11 + 5), index + 2);
    addQuestion({
      id: `vocab-sentence-${word.id}`,
      wordId: word.id,
      question: `Complete the sentence: ${sentence}`,
      choices: sentenceOptions.choices.map((choice) => choice.text),
      answer: sentenceOptions.answer,
      explanation: `${word.word} fits the sentence: it means “${word.meaning}.”`
    }, vocabularyModule, sentenceTopic, questions.length);
    if (word.exampleSource === "PDF story") {
      const contextOptions = answerFor(word.meaning, distinctDistractors(words, "meaning", word.meaning, index * 13 + 9), index + 3);
      addQuestion({
        id: `vocab-context-${word.id}`,
        wordId: word.id,
        question: `In this story sentence, what does “${word.word}” mean? “${word.example}”`,
        choices: contextOptions.choices.map((choice) => choice.text),
        answer: contextOptions.answer,
        explanation: `In this context, ${word.word} means “${word.meaning}.” Its use in the sentence supports that sense.`
      }, vocabularyModule, contextTopic, questions.length);
    }
  }
  for (const [index, item] of vocabularyBank.confusedPairs.flatMap((pair) =>
    pair.words.map((word) => ({ pair, word }))).entries()) {
    const { pair, word } = item;
    const pairWord = pair.words.find((candidate) => candidate.word !== word.word);
    const distractors = [pairWord.word];
    for (let offset = 0; offset < vocabularyBank.confusedPairs.length && distractors.length < 3; offset += 1) {
      const candidate = vocabularyBank.confusedPairs[(index + offset) % vocabularyBank.confusedPairs.length]
        .words.find((itemWord) => itemWord.word !== word.word && !distractors.includes(itemWord.word));
      if (candidate) distractors.push(candidate.word);
    }
    const sentence = word.example.replace(new RegExp(word.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "_____");
    const options = answerFor(word.word, distractors, index);
    addQuestion({
      id: `confused-${pair.id}-${word.word.toLowerCase().replace(/[^a-z]+/g, "-")}`,
      question: `Choose the word that completes the example: ${sentence}`,
      choices: options.choices.map((choice) => choice.text),
      answer: options.answer,
      explanation: `${word.word} means “${word.meaning}.” Its commonly confused partner, ${pairWord.word}, means “${pairWord.meaning}.”`
    }, vocabularyModule, confusedTopic, questions.length);
  }
  for (const item of vocabularyBank.comprehension) {
    const targetWord = words.find((word) =>
      item.question.toLowerCase().includes(word.word.toLowerCase()))?.id;
    addQuestion({ ...item, wordId: targetWord }, vocabularyModule, comprehensionTopic, questions.length);
  }
  for (const item of vocabularySet2.comprehension) {
    const targetWord = set2Words.find((word) =>
      item.question.toLowerCase().includes(word.word.toLowerCase()))?.id;
    addQuestion({
      ...item,
      wordId: targetWord,
      setId: "set-2",
      category: "English: Vocabulary / Vocabulary comprehension · Set 2"
    }, vocabularyModule, comprehensionTopic, questions.length);
  }
  return {
    ...vocabularyBank,
    vocabularySet2: { ...vocabularySet2, words: set2Words },
    stories: [
      { id: "story-1", title: vocabularyBank.story.title, instructions: vocabularyBank.story.instructions, chapters: vocabularyBank.story.chapters, words, source: vocabularyBank.source },
      { id: "story-2", title: vocabularySet2.story.title, instructions: vocabularySet2.story.instructions, chapters: vocabularySet2.story.chapters, words: set2Words, source: vocabularySet2.source }
    ],
    modules,
    questions,
    wordById,
    moduleCount: modules.length,
    topicCount: modules.reduce((count, module) => count + module.topics.length, 0)
  };
}

export async function loadStudyContent() {
  const [chapter1Markdown, chapter2Markdown, chapter3Markdown, chapter4Markdown, chapter5Markdown, chapter6Markdown, chapter7Markdown, aptitudeMarkdowns, physicsAptitudeMarkdowns, textbookMcqBank, physicsBank, physicsUnit18Revision, physicsUnit19Revision, physicsTeacherGuides, englishVocabularyBank, englishVocabularySet2, englishModuleBank, englishPrepositionGuideMarkdown, englishActivePassiveGuideMarkdown, ...physicsLessonMarkdown] = await Promise.all([
    fetchText(SOURCES.chapter1),
    fetchText(SOURCES.chapter2),
    fetchText(SOURCES.chapter3),
    fetchText(SOURCES.chapter4),
    fetchText(SOURCES.chapter5),
    fetchText(SOURCES.chapter6),
    fetchText(SOURCES.chapter7),
    Promise.all(SOURCES.aptitude.map(fetchText)),
    Promise.all(SOURCES.physicsAptitude.map(fetchText)),
    fetchJson(SOURCES.textbookMcqs),
    fetchJson(SOURCES.physics),
    fetchText(SOURCES.physicsUnit18Revision),
    fetchText(SOURCES.physicsUnit19Revision),
    fetchJson(SOURCES.physicsTeacherGuides),
    fetchJson(SOURCES.englishVocabulary),
    fetchJson(SOURCES.englishVocabularySet2),
    fetchJson(SOURCES.englishModules),
    fetchText(SOURCES.englishPrepositionGuide),
    fetchText(SOURCES.englishActivePassiveGuide),
    ...SOURCES.physicsLessons.map(fetchText)
  ]);
  const englishTopicBanks = await Promise.all(englishModuleBank.modules.flatMap((module) =>
    module.topics.map((topic) =>
      fetchJson(`./data/english/topics/${module.id}/${topic.id}.json`))));
  const unitResults = [chapter1Markdown, chapter2Markdown, chapter3Markdown].map(parseUnits);
  const units = new Map(unitResults.flatMap((result) => [...result.units]));
  const unitMcqs = unitResults.flatMap((result) => result.mcqs);
  const mcqFacts = unitResults.flatMap((result) => result.mcqFacts);
  const chapter5Mcqs = parseChapter5Mcqs(chapter5Markdown);
  const chapter6Mcqs = parseChapter6Mcqs(chapter6Markdown);
  const textbookMcqs = parseTextbookMcqs(textbookMcqBank);
  const physicsAptitudeByUnit = parsePhysicsAptitudeMcqs(physicsAptitudeMarkdowns);
  const physicsBankWithAptitude = {
    ...physicsBank,
    chapters: physicsBank.chapters.map((chapter) => ({
      ...chapter,
      questions: [...chapter.questions, ...(physicsAptitudeByUnit.get(chapter.unit) || [])]
    }))
  };
  const chapters = [
    units.get(1),
    units.get(2),
    units.get(3),
    parseChapter4(chapter4Markdown),
    parseChapter5(chapter5Markdown),
    parseChapter6(chapter6Markdown),
    parseChapter7(chapter7Markdown)
  ].filter(Boolean);
  return {
    chapters,
    mcqs: [...unitMcqs, ...chapter5Mcqs, ...chapter6Mcqs],
    mcqFacts,
    textbookMcqs,
    aptitudeMcqs: parseAptitudeMcqs(aptitudeMarkdowns),
    english: {
      ...parseEnglishContent(englishVocabularyBank, englishVocabularySet2, englishModuleBank, englishTopicBanks),
      prepositionGuideHtml: markdownToHtml(englishPrepositionGuideMarkdown),
      activePassiveGuideHtml: markdownToHtml(englishActivePassiveGuideMarkdown)
    },
    physics: parsePhysicsBank(physicsBankWithAptitude).map((chapter) => {
      const lessonIndex = chapter.unit - 20;
      const lesson = lessonIndex >= 0 && lessonIndex < physicsLessonMarkdown.length
        ? parsePhysicsLesson(physicsLessonMarkdown[lessonIndex])
        : null;
      const topics = lesson?.topics ?? chapter.topics;
      const teacherGuides = physicsTeacherGuides[String(chapter.unit)];
      if (!Array.isArray(teacherGuides) || teacherGuides.length !== topics.length) {
        throw new Error(`Physics unit ${chapter.unit} must have one teacher guide for each topic.`);
      }
      const guidedTopics = topics.map((topic, index) => {
        const guide = teacherGuides[index];
        const guideTopicTitle = typeof guide?.topic === "string"
          ? guide.topic.replace(/^\d+\.\d+(?:\.\d+)?(?:\s*[–—-]\s*\d+\.\d+(?:\.\d+)?)?\s*[—–:-]?\s*/, "")
          : "";
        if (!guide || guideTopicTitle !== topic.title || !guide.leadIn || !guide.question || !guide.answer) {
          throw new Error(`Physics unit ${chapter.unit} has a missing or mismatched teacher guide for topic ${index + 1}.`);
        }
        return {
          ...topic,
          teacherGuide: {
            leadInHtml: markdownToHtml(guide.leadIn),
            questionHtml: markdownToHtml(guide.question),
            answerHtml: markdownToHtml(guide.answer)
          }
        };
      });
      return {
        ...chapter,
        ...(lesson ? { ...lesson, lesson } : {}),
        topics: guidedTopics,
        revisionGuide: chapter.unit === 18 ? physicsUnit18Revision
          : chapter.unit === 19 ? physicsUnit19Revision : ""
      };
    })
  };
}
