# Upload HUD

Open `index.html` for the simulated transfer. To display your own transfer, include `style.css` and `script.js`, keep the font under `assets/`, and add a `<freeui-upload-hud>` element.

The preview follows your system theme until you choose Light or Dark. Set `data-theme="light"` or `data-theme="dark"` on each element to choose its appearance. Both use the same API.

```js
await customElements.whenDefined('freeui-upload-hud');
const hud = document.querySelector('freeui-upload-hud');
hud.setProgress({ name: 'cybertron-reel.mov', loaded: 4800000, total: 8000000, rate: 1200000 });

// Once the request body has been sent
hud.setProgress({ name: 'cybertron-reel.mov', loaded: 8000000, total: 8000000, phase: 'Verifying file' });

// Once the server confirms success
hud.setProgress({ name: 'cybertron-reel.mov', total: 8000000, approved: true, receipt: 'Stored and verified.' });
```

Pass byte counts and a measured rate in bytes per second from your uploader. The display converts the rate to Mbps and estimates the remaining time. Omit total for indeterminate progress. Each instance tracks its own display. The example timer only drives the demo.

With reduced motion enabled, the demo shows a completed transfer. Host applications can still report their actual progress.
