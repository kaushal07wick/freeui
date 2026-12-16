# Koi pond renderer

The simulation, koi mesh geometry, water shaders, lily pads and rock rendering are adapted from Himanshu Sangshetti’s [koipond at bb87225](https://github.com/Himanshu-Sangshetti/koipond/tree/bb87225288fbecf56be0c9c39c66fb87e29f30c4/src). The browser bundle includes three.js 0.170.0. Both projects are MIT licensed. The notices are in `KOIPOND-LICENSE.txt` and `THREE-LICENSE.txt` at the root of the component.

`sim.ts` contains the seeded school and feeding behavior. The surface, material presets and refraction are in `water.ts`, `stage.ts` and `../../pond.js`. The FreeUI adaptation adds a refracted image on the pond floor, printed image tones for Ink, reduced-motion support, a software renderer and an instance-based browser API. An empty backdrop restores the original procedural pond floor.

## Use

Load `assets/koi-engine.js` followed by `pond.js` as ordinary scripts. Give the canvas an explicit CSS width and height. Each call creates an independent pond.

```js
const pond = window.createKoiPond(canvas, {
  look: 'natural', // 'ink' or 'violet' (Dither)
  backdrop: 'assets/backdrops/river-stones.webp',
});
await pond.ready;
pond.setLook('ink');
await pond.setBackdrop(null);
pond.feed(0.5, 0.5);
pond.ripple(0.25, 0.75);
// When removing the pond
pond.destroy();
```

`feed` and `ripple` accept coordinates from 0 to 1. Pointer movement makes wakes, a tap splashes and a double tap or long press feeds the koi. `fish`, `seed` and `interactive` are optional mount settings. Backdrop images can be served from the same origin or a server that permits anonymous cross-origin image requests.

## Rebuild

From the component directory containing `pond.js`, install the pinned build tools into a temporary directory and rebuild the checked-in browser bundle.

```sh
koi_build_dir="$(mktemp -d)"
npm install --prefix "$koi_build_dir" three@0.170.0 esbuild@0.25.12
NODE_PATH="$koi_build_dir/node_modules" "$koi_build_dir/node_modules/.bin/esbuild" assets/engine/entry.ts --bundle --minify --global-name=KoiEngine --format=iife --target=es2020 --legal-comments=inline --outfile=assets/koi-engine.js
```
