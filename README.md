# My Savings Challenge v1.3.1

A multi-page, browser-local savings challenge application.

## Pages

- `index.html` — Home dashboard and global search. This is the GitHub Pages entry point.
- `savings.html` — The savings challenge, circle controls, dynamic denominations, and Undo/Redo.
- `history.html` — Activity log, summaries, and filters.
- `settings.html` — Shared theme, currency/plan, preferences, backup/restore, and privacy settings.

## Files

- `style.css` — Shared responsive design and floating navigation.
- `announcements.json` — The optional in-app updates feed.
- `js/core.js` — Shared state, localStorage, theme, navigation, dialogs, and backup logic.
- `js/home.js` — Home dashboard and search.
- `js/savings.js` — Savings circles, dynamic counts, collapse/expand, Undo/Redo.
- `js/history.js` — Activity history and summaries.
- `js/settings.js` — Universal settings.

## Deploying to GitHub Pages

Upload the contents of this folder to the root of the existing repository, preserving the `js/` folder. The root `index.html` is the Home page. Keep the site on the same GitHub Pages origin so the existing `savingsChallenge.v2` localStorage data remains available in the browser.

## Data and backups

Progress is stored in the browser's localStorage. It is not encrypted, password-protected, or cloud-synchronized. Export a JSON backup from Settings before changing devices or clearing browser data.

## Validation

The JavaScript files pass `node --check`. Static HTML-to-JavaScript element ID checks pass for all four pages. Manual browser/device testing should still be completed after deployment.
