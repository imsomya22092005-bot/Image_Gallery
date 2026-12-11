# Fable — Your moments, kept close

Fable is a responsive, browser-based photo gallery built with **HTML, CSS and vanilla JavaScript**. It brings everyday photo-library features into one place, with a focus on a clean interface, smooth interactions and device-local storage.

**Live demo:** https://imagegallery-sable.vercel.app/

## Features

- **Photo library** — Add multiple images at once or drag and drop them into the gallery.
- **Persistent photo storage** — Uploaded images are stored in the browser using IndexedDB, so they remain available after refreshes and reopening the site on the same browser.
- **Albums** — Create collections and organize photos into them.
- **Favorites** — Keep selected photos in a dedicated view.
- **Recently Deleted** — Restore deleted photos or permanently remove them. Deleted items are retained for up to 30 days.
- **Search and sorting** — Find photos by filename or album, and sort by date or name.
- **Grid and list layouts** — Switch between two ways to browse the library.
- **Photo viewer** — Open photos, move between them, view file information and run a slideshow.
- **On this day** — Revisit photos added on the same calendar date in earlier years.
- **Places** — Add your own location labels to photos.
- **Smart collections** — Group photos using their filenames, albums and image dimensions.
- **Duplicate finder** — Compare image previews to identify possible visually similar photos.
- **Responsive interface** — Layouts adapt to desktop, tablet and mobile screens.
- **Light and dark appearance** — Choose the theme that suits you.

## Built with

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and semantic elements |
| CSS3 | Layout, responsive styling, themes and animations |
| JavaScript (Vanilla) | Gallery interactions and application logic |
| IndexedDB | Persistent storage for uploaded image files |
| Local Storage | Preferences and lightweight gallery metadata |
| File API | Reading images selected by the user |
| Drag and Drop API | Importing images by dropping files |
| Canvas API | Generating image-preview hashes for similarity checks |

No frontend framework or backend server is required.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/imsomya22092005-bot/Image_Gallery.git
   ```

2. Open the project folder:

   ```bash
   cd Image_Gallery
   ```

3. Open `index.html` in a browser, preferably using the VS Code **Live Server** extension.

## Project structure

```text
Image_Gallery/
├── index.html   # Gallery structure and interface
├── style.css    # Styling, themes, animations and responsive layouts
├── script.js    # Gallery logic, interactions and browser storage
├── favicon.svg  # Fable browser icon
└── README.md    # Project documentation
```

## Storage and privacy

Fable is a frontend-only project. Uploaded image files are stored in IndexedDB in the browser where they were added. Favorites, album names, theme preference and some gallery metadata use Local Storage.

- Your uploaded images are not uploaded to a Fable application server.
- Local browser storage is not cloud backup or cross-device synchronization.
- Clearing the browser's site data can remove locally stored photos and preferences.
- The starter gallery uses sample images hosted by Unsplash; these are separate from your uploaded photos.

## Notes

- Smart collections use available metadata and image dimensions; they do not use AI image recognition.
- Duplicate finder reports possible visual matches, not guaranteed exact duplicates.
- The 30-day Recently Deleted period is enforced when the local library is loaded.

---

Built with care using HTML, CSS and JavaScript.
