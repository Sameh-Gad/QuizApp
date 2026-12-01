# Quiz App

A multiple-choice quiz built with vanilla JavaScript. Questions are loaded from a JSON file, and each question has a 30 second countdown.

A small JavaScript practice project built to apply DOM manipulation, event handling, and quiz logic.

## Features

- Questions loaded from `questions.json`, so adding a question needs no code change
- Right and wrong answers highlighted after each submit
- Progress bar, question bullets and a 30 second countdown per question
- Final score with a result message

## Tech stack

HTML5 · CSS3 · JavaScript (Fetch API, no libraries). It must be served over HTTP because it fetches `questions.json`.

## Run locally

No build step and no dependencies. Clone the repository and open `index.html`, or serve the folder:

```bash
git clone https://github.com/Sameh-Gad/QuizApp.git
cd QuizApp
python3 -m http.server 5500
```

Then open http://localhost:5500.

## Project structure

```text
QuizApp/
├── index.html
├── main.js          # quiz logic
├── questions.json   # question data
└── style.css
```
