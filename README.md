# HUBBUNA (حُبُّنَا)

**Our Love, Our Prayers, Our Future.**  
A romantic, Islamic-inspired personal web app for Abdussalam Tahir and Khadijah Lawal.

## Included
- Personal profiles and shared story timeline
- Love letters and saved memories
- Hausa funny stories and ability to add more
- Photo gallery using local browser storage (IndexedDB)
- Photo backup and restore
- Qur'anic duas
- Light/dark appearance
- Responsive mobile layout
- PWA manifest, service worker, offline app shell
- Smart installation pop-up with Install Now and Maybe Later

## Publish with GitHub Pages
1. Create/open the public repository (for example `hubbuna`).
2. Upload **all files in this folder directly into the repository root**.
3. Commit the changes to the `main` branch.
4. Open **Settings → Pages**.
5. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. Open the published HTTPS website in Chrome.

## Installation pop-up
The app asks to install after a short delay. If the browser supports the PWA install prompt, **Install Now** opens it. Otherwise, the app displays Android Chrome instructions. Choosing **Maybe Later** dismisses the prompt for that browser. The prompt does not appear while the app is already installed.

For the browser to offer native installation, use the published HTTPS URL and a supported browser. PWA install eligibility can vary by browser and device.

## Photo and data privacy
Photos are stored in IndexedDB in the current browser on the current device; they are not automatically uploaded to a server. Memories, letters, theme and custom stories use local browser storage. There is no login, cloud sync, or password protection in this version. Export backups regularly. Clearing browser storage may erase local data.

## Creator
Abdussalam Tahir Malumfashi  
ATM Digital Solutions & Services
