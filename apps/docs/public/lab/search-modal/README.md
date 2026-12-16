# Search modal

Open `index.html` to search a working print library. Search by title, contributor, subject, or publication detail. Use the arrow keys to move, Enter to open an entry, and Escape to close the palette. The search button, ⌘/Ctrl+K, and / reopen it.

Each entry opens a local page with its own fragment URL, publication details and related entries. Browser Back and Forward work between pages, and a direct link such as `index.html#coastal-almanac` opens the edition. Select **Studio index** to browse all entries. The theme follows the system until you choose **Light** or **Dark**, either in the palette or in the library toolbar.

`demo.js` supplies the library records, local destinations, and appearance controls. `script.js` supplies filtering, result selection, keyboard navigation, dialog focus, and the `command-search-select` event. Connect that event to your router in your own application. Its detail contains the result ID, title, and group.

All assets are included. Geist is distributed under the SIL Open Font License in `assets/GEIST-LICENSE.txt`.
