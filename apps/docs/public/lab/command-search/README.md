# Command search

Open `index.html` for Control's compact workspace search or `skynet.html` for Skynet's split registry search. Both run offline over the sample rows in each HTML file.

Type to filter, use ↑ and ↓ to move between matches, Enter to choose, and Escape to close. Reopen with the search button, ⌘/Ctrl+K, or /. Skynet updates the adjacent detail panel as the selection moves.

The preview opens on load. To start closed in an application, remove the final `open()` call in `script.js`. Add your own options with `data-search-option`, `data-title`, and `data-keywords`. Connect `command-search-select` to your application router or action handler. Its event detail includes the selected row’s ID, title, and group.
