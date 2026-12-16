# Split-flap message board

A silent, autonomous 6-row, 22-column message board. Each character advances on a pair of hinged leaves. Columns start in sequence, and the settled board uses no animation loop.

## Use it

Copy `style.css` and `script.js` into your page. Both work offline.

```html
<link rel="stylesheet" href="style.css">
<script defer src="script.js"></script>

<split-flap-board message="OSMOGREP&#10;SYSTEMS ONLINE"></split-flap-board>
```

```js
const board = document.querySelector('split-flap-board')
board.addEventListener('splitflapsettle', () => console.log(board.message))
board.setMessage('STUDIO 02\nSESSION AT 19:30')
// Assigning board.message or updating the message attribute also changes the board.
```

The board centres each line, wraps words at 22 characters and shows up to six rows. Newlines create deliberate breaks. Input is uppercased, accented Latin text is simplified, and unsupported glyphs use a question mark. Each board can display a different message. A later update takes precedence while the flaps are moving.

The board exposes its displayed text to screen readers. Reduced motion renders the message immediately. Backgrounding the tab or scrolling a moving board offscreen settles the letters. The demo includes a message editor and three examples.

This is a FreeUI reconstruction of the requested Vestaboard-style message wall. Review of the available Osmogrep website history did not locate an original implementation. The markup, face gradients, glyph reel and animation are authored here.
