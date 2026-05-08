# My Todo App

A lightweight browser-based todo list built with HTML, CSS, and vanilla JavaScript.

## Overview

This project is a small todo application that allows users to:
- add tasks with a title, due date, and description
- mark tasks completed with a checkbox
- edit or delete existing tasks
- view completed and remaining task counts
- persist tasks in `localStorage` so they remain after page refresh

## Features

- Responsive todo interface with task cards
- Add / Update task form with validation for title input
- Task completion toggle with real-time counts
- Edit existing tasks using the same form
- Delete tasks instantly
- Discard form changes with a confirmation dialog
- Persistent storage using browser `localStorage`

## How to use

1. Open `index.html` in your browser.
2. Click **Add New Task** to open the task form.
3. Enter a title, optional date, and description.
4. Click **Add Task** to save.
5. Use the checkbox to mark tasks as completed.
6. Click **Edit** to update a task or **Delete** to remove it.

## Files

- `index.html` — page structure and markup
- `styles.css` — app styling and layout
- `script.js` — task logic, persistence, and UI updates

## Built with

- HTML
- CSS
- JavaScript

## Notes

- Tasks are stored using `localStorage` under the key `data`.
- The app uses a generated task ID from the task title and timestamp.
- The form closes and resets automatically after adding/updating tasks.

##
- Live Site URL: [Checkout Live site Here](https://pathogenic-cmd.github.io/todo-app/)
