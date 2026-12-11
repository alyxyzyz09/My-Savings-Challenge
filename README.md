<div align="center">

# 💰 My Savings Challenge 💰

### *One circle at a time.*

Tap a circle. Save a coin. Watch the pile grow.

[![Live Site](https://img.shields.io/badge/🌐_Live_Site-Open_it-39C5BB?style=for-the-badge)](https://alyxyzyz09.github.io/My-Savings-Challenge/)
[![Stars](https://img.shields.io/github/stars/alyxyzyz09/My-Savings-Challenge?style=for-the-badge&logo=github&color=EDB91E)](https://github.com/alyxyzyz09/My-Savings-Challenge/stargazers)
![Version](https://img.shields.io/badge/version-1.3.1-FF6B7A?style=for-the-badge)
![No Account](https://img.shields.io/badge/no_account-needed-8FA893?style=for-the-badge)
![Private](https://img.shields.io/badge/data-stays_on_your_device-1D4ED8?style=for-the-badge)

### 👉 **[alyxyzyz09.github.io/My-Savings-Challenge](https://alyxyzyz09.github.io/My-Savings-Challenge/)** 👈

</div>

---

## ⭐ Enjoying it? Leave a star!

If this little app helps you save (or you just like how it looks), please **[⭐ star this repo](https://github.com/alyxyzyz09/My-Savings-Challenge)**. It's free, takes one second, and it genuinely makes my day. Thank you! 💛

---

## ✨ What is this?

A **private, browser-based savings challenge tracker**. Instead of ticking boxes on a paper chart, you tap digital circles, one for every coin or bill you put away. No sign-up, no ads, no tracking. Just you and your goal.

The classic plan is **365 circles that add up to ₱15,600**, but you can bend it to fit your life.

---

## 🪙 Features

| | |
|---|---|
| 🔵 **Tap-to-save circles** | Every denomination has its own circles in its real coin or bill color. |
| ➕➖ **Flexible circles** | Add a circle with **+**, remove one you added with **−**. |
| ↩️ **Undo & Redo** | Covers everything, even clearing a whole section. (`Ctrl+Z` / `Ctrl+Shift+Z`) |
| 🧠 **Personalized plans** | Answer 8 quick questions and your plan is split to match how you spend. |
| 💱 **Any currency** | PHP, USD, EUR, GBP, JPY, or build your own custom denominations. |
| 🎯 **Your own goal** | Use the plan total or set any target you like. |
| 📊 **Home dashboard** | Progress bar, milestones (25 / 50 / 75 / 100%), monthly snapshot, recent activity. |
| 🕰️ **History** | Filter by day, week, month, type, or denomination. Daily, weekly and monthly summaries. |
| 🔎 **Global search** | Find pages, denominations, settings and past activity from Home. |
| 🎨 **16 themes** | Pick a look in **Settings → Appearance**, or mix your own colors. |
| 💾 **Backup & restore** | Export or import a JSON file. Older backups still work. |
| 📱 **Mobile friendly** | Floating bottom menu, big tap targets, works great on phones. |

---

## 🎨 Themes

Switch themes any time in **Settings → Appearance**. Your choice is remembered on every page.

| Theme | Vibe |
|---|---|
| 🫒 Smoky Olive · 🌿 Plant Green · ☀️ Sunny Charcoal | The originals |
| 💙 Hatsune Miku (+ Dark) | Cyber-pop teal |
| ❤️ Kasane Teto (+ Dark) | Coral and charcoal |
| 🌲 Forest | Pine, sage and cream |
| 🕸️ Spider-Man | Midnight, cobalt, crimson |
| 🐍 Loki | Charcoal and gold |
| ⏳ TVA (+ Dark) | Retro 70s bureaucracy |
| 🖥️ Windows 95 | Silver bevels, teal desktop |
| ⬛⬜ Black & White (+ Dark) | Brutalist monochrome |
| 🐦 X Dim | Deep navy and sky blue |

Prefer your own palette? Use **Custom colors** in the same section.

---

## 🔒 Privacy

- Everything is stored **only in your browser** (`localStorage`) on **your device**.
- No account. No cloud. No tracking.
- It is **not encrypted** and **not synced**, so clearing site data or using private browsing can erase it.
- 👉 **Export a backup once in a while** (Settings → Backup & restore). Future you will be grateful.

---

## 🗂️ Project structure

```
My-Savings-Challenge/
├── index.html          🏠 Home dashboard + search (GitHub Pages entry)
├── savings.html        💰 The challenge itself
├── history.html        🕰️ Activity log and summaries
├── settings.html       ⚙️ Themes, plan, goal, backup, privacy
├── style.css           🧱 Shared layout and components
├── themes.css          🎨 All theme color tokens
├── announcements.json  📣 "What's new" feed
└── js/
    ├── core.js         🧠 State, storage, themes, dialogs, backup
    ├── home.js         🏠 Dashboard + search
    ├── savings.js      💰 Circles, undo/redo
    ├── history.js      🕰️ Filters and summaries
    └── settings.js     ⚙️ Settings page
```

### ➕ Adding a theme

Copy any block in `themes.css`, rename the `data-theme` value, change the colors, then add one line to `THEME_LIST` in `js/core.js`. That's it.

---

## 🚀 Run or deploy it yourself

1. Fork or download this repo.
2. Upload everything to the root of a GitHub repository, **keeping the `js/` folder**.
3. In **Settings → Pages**, publish from the `main` branch.
4. Open your site. Done! 🎉

> Keep the site on the same GitHub Pages address, or your saved progress won't carry over (browsers store data per site).

---

## 💌 Made by

**4ftrimg09**: [my website](https://alyx09.carrd.co/#websites)

If you made it this far, you know what to do:

<div align="center">

### ⭐ **[Leave a star](https://github.com/alyxyzyz09/My-Savings-Challenge)** ⭐

*Small, steady taps add up.* 💰

</div>
