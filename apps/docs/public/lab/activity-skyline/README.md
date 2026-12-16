# Activity skyline

Open `index.html` for a replayable example. To embed the chart, include `style.css` and `script.js` and add a `<freeui-activity-skyline>` element. Keep the bundled font under `assets/`.

The preview follows your system theme until you choose Light or Dark. Set `data-theme="light"` or `data-theme="dark"` on each element to choose its appearance. Both use the same API.

```js
await customElements.whenDefined('freeui-activity-skyline');
const skyline = document.querySelector('freeui-activity-skyline');
skyline.setData([
  { date: '2026-04-21', format: 'mov', size: 12582912, count: 3 },
  { date: '2026-04-21', format: 'wav', size: 8388608 },
], 2026);
skyline.replay();
```

Use UTC calendar dates and total bytes per record. Count defaults to one. The year defaults to the latest year in the records. Call `setData` to refresh and `replay` to run the entrance. Hover or tap a tile for its breakdown. With keyboard focus on the chart, use the arrows, Home, End, or Escape. Reduced motion displays the settled chart immediately.
