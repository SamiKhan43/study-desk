# Study Desk

A static, browser-based Computer Science exam preparation portal for Class 12 (Sindh Board). It keeps the interface, application logic, extracted chapter notes, and supplied source material organized in one project folder.

## Run locally

From the `study-desk` directory, start a local static server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. A local server is required because the app loads notes and MCQ data from local files.

## Project structure

```text
study-desk/
├── assets/
│   └── study-desk-logo.svg
├── index.html
├── styles.css
├── src/
│   ├── app.js
│   ├── content.js
│   └── storage.js
└── data/
    ├── extracted/
    │   ├── chapters-1-3-extracted.txt
    │   └── textbook-mcqs.json
    └── source/
        ├── aptitude-mcq-bank.md
        ├── chapter-notes/
        │   ├── chapter-1-3-notes.pdf
        │   ├── chapter-4-notes.html
        │   ├── chapter-5-notes.md
        │   └── model-paper.pdf
        └── textbooks/
```

## Content coverage

- Chapters 1–3: the supplied exam-notes PDF and its extracted text.
- Chapter 4: `data/source/chapter-notes/chapter-4-notes.html`.
- Chapter 5: `data/source/chapter-notes/chapter-5-notes.md`.
- Chapter notes are continuous, scrollable reading pages with a searchable topic list. Long answers are clearly marked as 8–10 mark questions, with main and inner headings styled distinctly. Priority C long-question prompts from the supplied Chapter 1–3 notes are omitted from the reader; original source files are unchanged. Source-provided or directly listed processes are shown as board-drawable diagrams. PDF line wraps, comparison tables and code examples are formatted for easier reading, and source references are shown separately from question wording.
- Chapter MCQs have their own practice page. The textbook exercise MCQs from Units 1–6 are organized into separate unit practice sets in `data/extracted/textbook-mcqs.json`, with source PDF page links. The exercise pages do not include answer keys, so textbook questions are self-practice only and are not graded or added to scores. Questions with answer keys from the supplied notes remain in separate scored sets; source MCQ facts without options are shown as answer-reveal cards.
- Aptitude: `data/source/aptitude-mcq-bank.md` provides 363 Class 12 unit MCQs and a 40-question mixed test, all with answer keys. Class 11 aptitude material was not present in the current files.
- Chapter MCQ practice and timed tests: keyed questions from Chapters 1 and 5, plus the supplied Class 12 entry-test bank.

Study progress, bookmarks, MCQ attempts, and test results are stored in this browser's localStorage.
