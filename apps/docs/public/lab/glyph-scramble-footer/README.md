# Glyph scramble links

Apply `.glyph-text` to any text for a light sweep across the letters. Put a label inside a `.glyph-link` anchor to scramble its letters on hover or keyboard focus. The label resolves from left to right between an orange pixel and a sliding arrow.

```html
<span class="glyph-text">Film index</span>
<a class="glyph-link" href="/films"><span>Browse films</span></a>
```

Copy the component from the Code tab or load the stylesheet and deferred script alongside the font in `assets/`. Replace the example labels and destinations. The effects work independently anywhere on the page. Reduced motion keeps the text still, and native links also work with JavaScript disabled.
