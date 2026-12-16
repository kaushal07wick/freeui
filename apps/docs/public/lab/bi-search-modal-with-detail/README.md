# Bi-search modal with detail

Open `index.html` to browse a field-recording library with a live detail pane. The six sample takes, cue sheets and font are bundled here. The page also works offline.

Type one or more words to search titles, recording locations, dates, format information or cue notes. Move through matches with the arrow keys or pointer. Enter, a result click, or **Open sheet** opens the take’s full cue sheet. The sheet includes a save toggle, a downloadable timestamped CSV and a bookmarkable `?take=…` URL.

Escape closes search. Open it again with **Search takes**, Ctrl/Cmd+K or /. The theme follows the system initially. Use the theme switch in either view to override it. Saved takes and theme preferences persist locally when browser storage is available.

The generic keyboard, query and selection code lives in `script.js`. The data, markup builder, theme and sheet actions live in `demo.js`. Listen to the bubbling `command-search-select` event to handle destinations in a host. Its detail includes `id`, `title` and `group`. The bundled Jura font includes its SIL Open Font License in `assets/Jura-OFL.txt`.
