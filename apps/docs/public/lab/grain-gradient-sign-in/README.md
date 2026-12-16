# Grain gradient sign-in

Open `index.html` to try the standalone sign-in screen. The ZIP contains the artwork and renderer. The catalog’s **Copy component** action embeds both in a single HTML file.

Edit the wordmark and caption in `index.html`. The orange-and-white palette and motion settings live in `script.js`. The artwork rests when the tab is hidden or the panel scrolls out of view. Visitors who prefer reduced motion or lack WebGL see a still of the same gradient.

The sample form validates both fields, clears the password and displays a local confirmation. Connect its submit handler to your own authentication service to sign users in.

The split layout draws on [Solace UI’s Auth Section 1](https://21st.dev/@solaceui/components/auth-section-1). The bundled grain renderer comes from [Paper Shaders](https://github.com/paper-design/shaders) 0.0.84. Its Apache 2.0 license and copyright notice are in `assets/`.
