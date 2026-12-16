# IRIS Buddy

A floating, pointer-aware robot with a modeless chat panel. Open `index.html` directly or serve this directory with a static HTTP server. The component uses native HTML, CSS, and JavaScript.

Click or tap Buddy to chat. A drag pins the robot on release. Four quick changes of horizontal direction within 800 ms release it to roam. The motion button provides the same pin and release controls from the keyboard. Press Escape to dismiss chat. The skin selector includes Dark, Light, Cyberpunk with a visor, and Old school with a cowboy hat.

The component adapts the mascot SVG, four original palettes, movement timings, and anchored panel from the Mangalore IRIS copilot. Skin and placement use the browser-local key `freeui.iris-buddy.v1`. The preview respects reduced motion and pauses wandering while the conversation is open or the document is hidden.

Chat responses use local sample records. Messages stay in memory for the life of the page. Module selection dispatches a bubbling `iris-buddy:module` event with `event.detail.label`, which a host application can use to navigate.
