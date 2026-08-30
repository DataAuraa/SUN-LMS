# Sharda University LMS — AI/DS/GenAI Placement Accelerator

A production-grade, **60-Hour AI / Data Science / GenAI Placement Accelerator LMS** built as a pure static portal with zero build step — open directly in any browser.

## 🌐 Live Demo

> **Deployed on Netlify** → [https://sharda-university-lms.netlify.app](https://sharda-university-lms.netlify.app)

---

## 🗂️ Portal Modules

| Page | Description |
|---|---|
| [`index.html`](index.html) | Main LMS portal — Hero, Curriculum, Live Session, Analytics |
| [`day1.html`](day1.html) — [`day12.html`](day12.html) | 12-Day curriculum deep-dive with topic drawer panels |
| [`quiz.html`](quiz.html) | 120-question interactive MCQ Assessment Engine (10/day) |
| [`progress.html`](progress.html) | Student learning roadmap, skill mastery bars, PO badge tracker |
| [`tech-stack.html`](tech-stack.html) | Platform architecture deep-dive with live simulators |

---

## 🎨 Multi-Theme System

The portal ships with **3 built-in themes**, switchable from the top navigation bar icon:

| Theme | Mode | Shortcut |
|---|---|---|
| 🌙 Midnight Obsidian | Default Dark | — |
| ☀️ Clean Pearl Light | Modern Light Campus | `Alt + T` |
| 🌌 Cyber Neon | Terminal Emerald | Click Icon |

---

## 🔑 Demo Login Credentials

Open the portal, click **Login**, then expand the **"Hidden Demo Credentials"** drawer:

| Role | Email | Password |
|---|---|---|
| Student | `student@sharda.edu` | `Student@2026` |
| Trainer | `trainer@sharda.edu` | `Trainer@2026` |
| Super Admin | `admin@sharda.edu` | `Admin@2026` |
| Placement Officer | `placement@sharda.edu` | `Placement@2026` |

---

## 🛠️ Tech Stack

- **HTML5 / CSS3 / Vanilla JS** — Zero framework, zero build step
- **Font Awesome 6.5** — Icon system
- **Google Fonts** — Inter + JetBrains Mono
- **Chart.js** — Attendance donut & analytics
- **localStorage** — Session & theme persistence

---

## 📁 File Structure

```
├── index.html            # Main portal
├── day1.html–day12.html  # 12 curriculum day pages
├── day1-topics.js–...    # Topic drawer data per day
├── quiz.html / quiz.js / quiz.css    # Assessment engine
├── progress.html / progress.js / progress.css  # Student dashboard
├── tech-stack.html / tech-stack.js / tech-stack.css  # Architecture page
├── styles.css            # Core portal stylesheet
├── day.css               # Day page stylesheet
├── auth.css / auth.js    # Auth & enrollment system
├── theme.css / theme.js  # Multi-theme engine
├── topic-panel.css / topic-panel.js  # Topic drawer system
└── script.js             # Core portal scripts
```

---

## 🚀 Deployment

This is a **static site** — no server, no build process required.

### Deploy to Netlify (Recommended)
1. Push to GitHub
2. Connect repo at [app.netlify.com](https://app.netlify.com)
3. Publish directory: `.` (root)
4. Done — auto-deploys on every push

---

## 👨‍💼 Developer

> **This theme developed and managed by Prof. Anjit Raja R @ Copyrighted 2026**

© 2026 Sharda University — 60-Hour AI/DS/GenAI Placement Accelerator LMS — All Rights Reserved
