# Study Desk

Study Desk is a static, browser-based study portal for Computer Science and Physics students following the Sindh Board syllabus. It combines chapter study material, textbook practice questions, aptitude MCQs, Physics preparation, timed tests, bookmarks, and saved progress in one responsive interface.

**Live site:** <https://samikhan43.github.io/study-desk/>

## Features

- **Chapter notes** for Units 1-6, with topic navigation, in-chapter search, bookmarks, and completion tracking.
- **Computer Science MCQs** for keyed chapter questions and textbook exercise sets for Units 1-6.
- **Aptitude practice** with the supplied Computer Science bank and Physics MCQs divided into chapters.
- **Class 12 Physics preparation** for Units 15-28: detailed explanations for Units 15-19 (overview notes for Units 20-28), formula search, all 140 textbook exercise MCQs (10 per unit) plus extra entrance-test MCQs, and saved topic progress.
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
│   │   └── class-12.json
│   └── source/
│       ├── aptitude-mcq-bank.md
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
| Aptitude | `aptitude-mcq-bank.md` | Unit MCQs and mixed timed tests with answer keys |
| Physics | `data/physics/class-12.json` | Study section for Units 15-28. Every unit has its 10 textbook exercise MCQs (ids `physics-uNN-tb-N`, labelled "Textbook MCQ · Exercise QN" and listed first) with explanations, followed by additional practice MCQs (385 Physics MCQs in total). Units 15-19 have detailed explanations; Units 20-28 currently show overview notes |

Chapter and textbook content is presented as study material rather than a replacement for the official textbooks or board guidance.
The Physics module is being expanded in five-unit batches from the supplied Class 12 textbook. Units 15-19 currently have detailed explanations and a larger MCQ bank; Units 20-28 show overview notes until their detailed explanations are prepared. The textbook exercise MCQs have no printed answer key, so answers were derived and checked from the physics; a few ambiguous items are explained in their explanation text. Physics practice is also linked from Aptitude preparation. NED's latest available official FAQ and sample paper are linked in the app; the 2027 topic coverage is not yet confirmed. Class 11 Physics can be added when its source is provided.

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
