<div align="center">

# ✅ Agenda - A Simple Task Manager

**Plan. Organize. Get it done.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<img src="screenshots/task-list.png" alt="Agenda showing a task in the list" width="900">

</div>

---

## 📖 About

Agenda is a clean, component-based task manager built with React. Add tasks with a due date and category, then track what is pending and what is done.

## ✨ Features

| | Feature | What it does |
|---|---|---|
| ➕ | **Add tasks** | Title, optional description, due date and category |
| ✏️ | **Edit and delete** | Update or remove any task from its card |
| ☑️ | **Toggle completion** | Mark a task done with one click |
| 🏷️ | **Categories** | Work, Personal, Study and Others, colour-coded |
| 📊 | **Live counts** | Total, pending and completed at a glance |

<br><br>

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Visit_App-6C55E0?style=for-the-badge&logo=vercel&logoColor=white)](https://agenda-task-manager.vercel.app/)

## 📸 Screenshots

| Empty dashboard | Add a new task |
|---|---|
| <img src="screenshots/dashboard.png" alt="Empty dashboard"> | <img src="screenshots/add-task.png" alt="Add task form"> |

<details>
<summary>👨‍💻 Peek at the code</summary>
<br>
<img src="screenshots/code.png" alt="Project code in VS Code">
</details>

## 🗂️ Project Structure

```text
src/
├── components/
│   ├── Form.jsx       # Add / edit task form
│   ├── Header.jsx     # Title and Add Task button
│   ├── Sidebar.jsx    # Navigation and tag counts
│   ├── TaskList.jsx   # Stats, search and filter
│   └── TCard.jsx      # Single task card
├── App.jsx            # Root component and task state
├── index.css
└── main.jsx
```

## 🚀 Getting Started

```bash
git clone https://github.com/YOUR-USERNAME/agenda-task-manager.git
cd agenda-task-manager
npm install
npm run dev
```

Then open `http://localhost:5173`.

## 🛣️ Roadmap

- [ ] Responsive mobile layout
- [ ] Due-date reminders

---

<div align="center">

Made with 💜 by

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/signature-white.svg">
  <img src="assets/signature-black.svg" alt="Manas Pancholi" width="220">
</picture>

⭐ Star this repo if you like it

</div>