# Halftone wordmark footer

Copy the footer from `index.html`, load `style.css` and the deferred `script.js`, and keep the neighboring `assets/` folder. The component and fonts run offline. The directory, social links and contact details are editable HTML anchors. Replace the text inside `.hwf-fallback` to change the wordmark. The default uses the original “orionedge” artwork as an inline outline. For any other text, the canvas samples the new letters, fits them to the available width and crops their lower edge.

Move a pointer through the letters to scatter the dots. Click or tap to send a ripple through them. With a keyboard, focus the wordmark and press Enter or Space. Reduced motion keeps the dots still. The directory, back-to-top link and text wordmark also work with JavaScript disabled.

The electric blue, ink and ripple accent are the three color properties at the start of `.hwf-root` in the stylesheet. The demo uses Manrope for custom wordmarks and directory links and JetBrains Mono for the headings. Their SIL Open Font Licenses are included in `assets/`.
