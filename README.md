# Study Desk

Study Desk is a static, browser-based study portal for Computer Science Class 12 students following the Sindh Board syllabus. It combines chapter notes, textbook practice questions, aptitude MCQs, timed tests, bookmarks, and saved progress in one responsive interface.

**Live site:** <https://samikhan43.github.io/study-desk/>

## Features

- **Chapter notes** for Units 1-5, with topic navigation, in-chapter search, bookmarks, and completion tracking.
- **Computer Science MCQs** for keyed chapter questions and textbook exercise sets for Units 1-6.
- **Aptitude practice** using the supplied entry-test question bank.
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
│   └── source/
│       ├── aptitude-mcq-bank.md
│       ├── chapter-notes/
│       │   ├── chapter-1-3-notes.pdf
│       │   ├── chapter-4-notes.html
│       │   ├── chapter-5-notes.md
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
| Units 1-3 | Extracted notes and source PDF | Chapter reader, keyed MCQs, definitions, and short/long answers |
| Unit 4 | `chapter-4-notes.html` | Chapter reader and topic search |
| Unit 5 | `chapter-5-notes.md` | Chapter reader and topic search |
| Textbook exercises | `textbook-mcqs.json` linked to Units 1-6 PDFs | 60 practice MCQs organized by unit; no grading is applied to these exercise sets |
| Aptitude | `aptitude-mcq-bank.md` | Unit MCQs and mixed timed tests with answer keys |

Chapter and textbook content is presented as study material rather than a replacement for the official textbooks or board guidance.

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
