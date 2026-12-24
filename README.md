# Study Desk

Study Desk is a static, browser-based study portal for Computer Science and Physics students following the Sindh Board syllabus. It combines chapter study material, textbook practice questions, aptitude MCQs, Physics preparation, timed tests, bookmarks, and saved progress in one responsive interface.

**Live site:** <https://samikhan43.github.io/study-desk/>

## Features

- **Chapter notes** for Units 1-6, with topic navigation, in-chapter search, bookmarks, and completion tracking.
- **Computer Science MCQs** for keyed chapter questions and textbook exercise sets for Units 1-6.
- **Aptitude practice** with the supplied Computer Science bank and Physics MCQs divided into chapters.
- **Class 12 Physics preparation** for Units 15-28: textbook-aligned, chapter-length explanations for Units 20-28, with worked examples, formula sheets, chapter summaries and NED entry-test focus, alongside formula search and saved topic progress.
- **English Aptitude preparation** with the supplied 120-word vocabulary collection and Vocabulary Path Set 2 (30 words, a three-chapter story and 10 comprehension questions), plus revision, six English modules, topic/mixed practice and timed mock tests.
- **Timed practice tests** with answer selection and test-history summaries.
- **Dashboard and progress tracking** for completed topics, recent study, answer accuracy, and test activity.
- **Global search** across notes and available questions.
- **Light and dark themes**, with responsive navigation for desktop and mobile.
- **Browser persistence** through `localStorage`; no account or backend is required.

## Run locally

Study Desk has no build step or package dependencies. Because the app fetches local JSON and text files, run it through a local HTTP server rather than opening `index.html` directly.

```sh
cd study-desk
python3 -m http.server 8000
```

Open <http://localhost:8000>.

You can also use another static server, for example:

```sh
npx serve .
```

## Project structure

```text
study-desk/
├── assets/
│   └── study-desk-logo.svg
├── data/
│   ├── extracted/
│   │   ├── chapters-1-3-extracted.txt
│   │   └── textbook-mcqs.json
│   ├── physics/
│   │   ├── class-12.json
│   │   ├── teacher-guides.json
│   │   └── lessons/
│   │       ├── unit-20.md
│   │       ├── ...
│   │       └── unit-28.md
│   ├── english/
│   │   ├── vocabulary-master.md
│   │   ├── vocabulary.json
│   │   ├── vocabulary-set-2.json
│   │   ├── modules.json
│   │   └── topics/
│   │       ├── grammar/
│   │       │   ├── parts-of-speech.json
│   │       │   └── tenses.json
│   │       └── ...
│   └── source/
│       ├── aptitude/
│       │   ├── computer-science-unit-1.md
│       │   ├── ...
│       │   ├── computer-science-mixed-test.md
│       │   ├── physics-unit-15.md
│       │   └── ...
│       ├── chapter-notes/
│       │   ├── chapter-1-notes.md
│       │   ├── chapter-2-notes.md
│       │   ├── chapter-3-notes.md
│       │   ├── chapter-4-notes.md
│       │   ├── chapter-5-notes.md
│       │   ├── chapter-6-notes.md
│       │   └── model-paper.pdf
│       └── textbooks/
│           ├── Unit-1-Computer-Systems.pdf
│           ├── Unit-2-Computational-Thinking-and-Algorithms.pdf
│           ├── Unit-3-Programming-Fundamentals.pdf
│           ├── Unit-4-Data-and-Analysis.pdf
│           ├── Unit-5-Application-and-Impacts-of-Computing.pdf
│           └── Unit-6-Entrepreneurship-in-the-Digital-Age.pdf
├── src/
│   ├── app.js
│   ├── content.js
│   └── storage.js
├── index.html
├── styles.css
└── styles-mcq.css
```

## Content coverage

| Area | Source | App behavior |
| --- | --- | --- |
| Units 1-3 | `chapter-1-notes.md` through `chapter-3-notes.md` | Chapter reader, keyed MCQs, definitions, and short/long answers |
| Unit 4 | `chapter-4-notes.md` | Chapter reader and topic search |
| Unit 5 | `chapter-5-notes.md` | Chapter reader and topic search |
| Unit 6 | `chapter-6-notes.md` | Exam-prioritized notes, questions, comparisons and revision |
| Textbook exercises | `textbook-mcqs.json` linked to Units 1-6 PDFs | 60 practice MCQs organized by unit; no grading is applied to these exercise sets |
| Aptitude | `data/source/aptitude/` | Separate Markdown MCQ files for Computer Science Units 1-6, the mixed test, and Physics Units 15-28 |
| Physics | `data/physics/class-12.json`, `data/physics/teacher-guides.json`, and `data/physics/lessons/unit-20.md` through `unit-28.md` | Study section for Units 15-28. All topics include teacher-led introductions and interactive think-and-reveal reasoning; Units 20-28 also include textbook-aligned lessons, worked numericals, formula sheets, summaries, common mistakes and NED entry-test focus. Textbook exercise MCQs stay in the Physics bank; aptitude MCQs are maintained in per-unit Markdown files |

Chapter and textbook content is presented as study material rather than a replacement for the official textbooks or board guidance.
The Units 20-28 lesson files follow the corresponding source PDFs in `data/source/physics/chapters/`. Their numbered topic sections are loaded into the existing Physics reader; chapter introductions, objectives, formula sheets, summaries, common mistakes and entry-test focus appear alongside the lessons. NED does not publish an official topic-weightage claim in these lessons.

## Saved data

Study Desk stores the following in browser `localStorage` under `study-desk-progress-v1`:

- Completed note topics
- Bookmarks
- MCQ attempts
- Timed-test results
- Last-opened study topic
- Theme preference

Progress belongs to the current browser and origin. Clearing site data or switching to a private browser profile may remove or separate saved progress.

## Technology

- Semantic HTML
- Modern CSS
- Vanilla JavaScript ES modules
- Static JSON, Markdown, HTML, and PDF source material
- GitHub Pages for hosting

No framework or backend setup is required.
