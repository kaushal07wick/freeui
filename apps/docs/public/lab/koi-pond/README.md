# Koi pond

Natural, Ink, and Dither (the upstream Violet palette) share one swimming simulation. Choose a pond bed in **Background image**. Glide across the pond to disturb the surface. Double-tap to drop food, or focus the pond and press Enter.

## Use it as a background

Serve this folder and place the pond behind your own content. Give its parent a height. For example, put this iframe in a relatively positioned hero and layer your content above it.

```html
<iframe src="./koi-pond/index.html?background&look=ink&bed=river-stones"
        title="Decorative koi pond" aria-hidden="true" tabindex="-1"
        style="position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none"></iframe>
```

The `background` parameter hides the editor. Choose `natural`, `ink`, or `violet` for `look`. The `bed` values are `river-stones`, `basalt`, and `green-water`. Omit the bed for the original procedural water. The preview uses still images for reduced motion. A Canvas 2D renderer supports browsers without WebGL2, with a still image if rendering is unavailable.

For direct integration, load `assets/koi-engine.js` and `pond.js` in that order, then mount onto a canvas. Keep the returned controller to change looks and images. Destroy it when the canvas unmounts.

```js
const pond = window.createKoiPond(canvas, { look: "natural" });
pond.setLook("violet");
await pond.setBackdrop("./assets/backdrops/basalt.webp");
pond.feed(0.5, 0.5);
// On unmount
pond.destroy();
```

The three looks, koi simulation, and water renderer come from [koipond](https://github.com/Himanshu-Sangshetti/koipond). The image beds are original FreeUI artwork. The source ZIP includes the editable engine, locally bundled renderer, and license notices for koipond and Three.js.
