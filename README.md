# EdBytes Milestone 3 — A Small Task List

A beginner-friendly task list built from the supplied EdBytes starter pack using HTML, CSS and JavaScript.

## Features
- Add tasks using the form (blank or whitespace-only entries are rejected).
- Delete an individual task.
- Save task changes to browser `localStorage`.
- Restore saved tasks when the page is refreshed or reopened.
- Responsive layout for desktop and mobile screens.

## Run locally
1. Extract this folder.
2. Open `index.html` in a modern browser.
3. Add a task, refresh the page, and confirm the task remains.
4. Delete a task and refresh again to confirm the deletion remains saved.

No package installation or build step is required.

## Files
- `index.html` — page structure and form
- `style.css` — responsive styling
- `app.js` — add, delete, render, and localStorage logic

## Test note for Milestone 3
- Ordinary case: entered `Practise JavaScript arrays`; it appeared in the list and remained after refreshing.
- Boundary case: submitted an empty or whitespace-only value; the app displayed a validation message and did not add an empty task.
- Delete case: deleted a task; it disappeared and remained deleted after refreshing.

## What I learned
I learned how to handle form submission in JavaScript, update a list safely with DOM methods, and use `localStorage` with JSON to preserve data between browser refreshes.

All task examples used for testing are dummy practice data. Tasks are stored only in the current browser on the current device.
