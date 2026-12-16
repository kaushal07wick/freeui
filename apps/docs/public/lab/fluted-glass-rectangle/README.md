# Fluted glass rectangle

Open `index.html` to view the scene. The figure fills its container. Give the container a height when embedding it in a layout.

Move the pointer to turn the glass. Hovering over the slab lifts it. A click or a focused Enter or Space rotates it by a quarter turn. Double-click or press R to replay its rise through the tiled floor. Reduced motion applies the new pose immediately.

The Three.js renderer, rounded geometry, and studio environment come from `three@0.160.0`. The bundled classic script in `assets/three-r160.js` runs from a local file and includes the `RoundedBoxGeometry` and `RoomEnvironment` addons. Keep `assets/three-LICENSE.txt` with it.

The poster is a render of this scene. It stays visible when JavaScript or WebGL is unavailable.
