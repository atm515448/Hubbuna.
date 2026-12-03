# HUBBUNA (حُبُّنَا)

**Our Love, Our Prayers, Our Future.**  
**Soyayyarmu • Addu'o'inmu • Makomarmu.**

A private, mobile-first romantic and Islamic-inspired keepsake app for **Abdussalam Tahir (Abu Abdullah / أبو عبد الله)** and **Khadijah Lawal (Ummu Abdullah / أم عبد الله)**, affectionately called **Habibaty ❤️**.

## What's included
- Redesigned responsive interface with larger phone-friendly typography, stronger plum/rose/gold palette, spacious cards and mobile bottom navigation.
- Page-based navigation so each area opens separately, with compact consistent cards and responsive two-column layouts on larger screens.
- Poems & Sweet Words page with five original short poems.
- Our Story section contains the first-person love letter and space for genuine moments added by the two users. It does not invent a meeting date or events.
- Love notes, Hausa Smile Corner, private photo gallery, Qur'anic duas, dark mode and PWA install prompt.
- Export/restore options for photos and export for text data.
- **Our Days**: add real dates (anniversaries, birthdays) and see days to go; the next one shows on Home.
- **PIN lock**: optional 4-digit PIN, locks on open and after a minute away. It is a privacy screen, not encryption.
- **Backup everything**: one file with text, special days and photos, plus a gentle monthly reminder and restore.
- Offline app shell through the service worker.

- **v7**: profile cards and an Our Identity table, seven original Hausa/English love songs (including *Khadijah – Adɗu'ata* and *Habibaty – My Prayer For You*), Hausa-English love messages with Copy/Share, Arabic love words, an expanded Dua Corner (protection, health, knowledge, provision, family) and a private music player.

- The former nine-chapter promotional Story cards have been removed; the Story page keeps the letter and user-added moments.
- **v8**: the app now speaks in Habiby's own voice. Laugh & Learn has 22 long Hausa stories (funny, love, compassion, learning, awareness) with save, share, copy and Surprise me. Our Story is a first-person love letter in Hausa and English. Added Message of the day, a full-screen photo viewer with captions, and PNG app icons.

- **v9**: Hausa/English language switch for the whole app (button in the top bar; the choice is remembered) and six more original songs (13 in total) with Hausa, English and Arabic filters.

## Privacy and storage
Photos are stored in IndexedDB in the current browser on this device and are not automatically uploaded. Text memories, letters and custom stories use local browser storage. There is no login, cloud sync or remote backup in this version. Export backups before clearing browser data or changing devices.

## Publish on GitHub Pages
Upload/replace all project files in the repository root, commit the changes, and ensure GitHub Pages is enabled for the correct branch and folder. Open the published HTTPS site and refresh it. If an older version remains visible, close the installed app/browser tab and clear the site's cached data or wait for the service worker update.

## Credits
Created by **Abdussalam Tahir Malumfashi**  
**ATM Digital Solutions & Services**

## v10

## v11 Chat
- New Chat page: private chat between Habiby and Habibaty over Firebase (data/Wi-Fi), end-to-end locked with a shared secret phrase, photos, voice notes, ticks (sent/delivered/seen), typing and last seen.
- Needs one-time setup: see SETUP-CHAT.md, firestore.rules and firebase-config.js.


## Latest private-chat and layout update
- Removed the repeated Chat-page heading banner and the global branded footer so pages focus on their own content.
- Added recent-message search, reply previews, editing of your own text messages, forwarding within the private conversation, emoji reactions, delete-for-everyone for your own messages, and local hide-for-me.
- Added a Data Saver switch (60 instead of 200 recent messages, stronger photo compression, and shorter/lower-bitrate voice notes).
- Added lazy photo loading and corrected the local font folder used by the stylesheet and offline cache.
- Bumped the service-worker cache to v14.
