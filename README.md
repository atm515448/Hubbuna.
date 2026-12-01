# HUBBUNA — Abdussalam & Khadijah

A responsive, installable GitHub Pages web app for keeping love notes, memories, light-hearted Hausa stories, duas and photos.

## Files
- `index.html` — app pages and navigation
- `style.css` — responsive modern design
- `app.js` — app behaviour and local storage
- `manifest.json` — PWA details
- `sw.js` — offline app shell cache

## Publish on GitHub Pages
1. Create a public repository named `hubbuna` (or your preferred name).
2. Upload all five files into the repository root (not inside another folder).
3. Commit the files.
4. In repository Settings → Pages, select Deploy from a branch, choose `main` and `/ (root)`, then Save.
5. Open the published GitHub Pages URL using Chrome.

## Photo privacy and backups
Photos selected in the gallery are stored in IndexedDB in the browser on that device. The app does not upload photos to GitHub or a server. Use **Export backup** in the gallery to save a JSON backup and **Import backup** to restore it. Browser storage can be cleared by the phone, so keep a backup in a safe place. This local gallery is not synced between phones and is not password-protected.

## Notes
- Saved text memories, letters and custom stories use browser localStorage.
- The built-in funny stories are light-hearted fictional jokes.
- The two Kunya labels and names are displayed as provided: Abdussalam — Abu Abdullah; Khadijah Lawal — Ummu Abdullah.
- The app has no payment, account, cloud sync or public sharing backend.
- The Google Fonts import is optional; if offline, system fallback fonts are used.
