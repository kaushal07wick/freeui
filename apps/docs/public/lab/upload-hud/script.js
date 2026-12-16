(() => {
  class UploadHud extends HTMLElement {
    connectedCallback() {
      if (this.fields) return;
      this.innerHTML = `<div class="upload-summary">
          <header class="upload-readout">
            <svg class="upload-orbit" viewBox="-30 -29 60 58" aria-hidden="true">
              <g class="upload-check"><circle r="21"/><path d="m-9 0 6 6L10 -7"/></g>
              <g class="upload-spindle" transform="rotate(-25)">
                <g transform="translate(0 7) scale(1 .48)">
                  <circle r="22"/><circle r="15"/>
                  <circle class="orbit-turn" r="18.5" pathLength="100" stroke-dasharray="1 9" stroke-width="6"/>
                </g>
                <path class="orbit-shaft" d="M-9 -6v13m18-13v13M-5 -4v13m10-13v13"/>
                <g transform="translate(0 -5) scale(1 .48)">
                  <circle r="19"/><circle r="12"/>
                  <circle class="orbit-turn" r="15.5" pathLength="100" stroke-dasharray="1.5 11" stroke-width="6"/>
                  <circle class="orbit-turn orbit-glint" r="19" pathLength="100" stroke-dasharray="14 86"/>
                </g>
              </g>
            </svg>
            <p role="status" data-upload="phase"></p>
            <strong data-upload="name"></strong>
          </header>
          <p class="upload-receipt-note" data-upload="receipt"></p>
          <div class="upload-telemetry">
            <b data-upload="percent" aria-hidden="true"></b>
            <dl class="upload-stats" data-upload="stats">
              <div><dt>Transferred</dt><dd data-upload="bytes"></dd></div>
              <div><dt>Upload speed</dt><dd data-upload="rate"></dd></div>
              <div><dt>Est. time left</dt><dd data-upload="eta"></dd></div>
            </dl>
          </div>
        </div>
        <div class="upload-gauge" aria-hidden="true">
          <div class="upload-tank"><i class="upload-tank-fill"></i></div>
          <i class="upload-level-marker"></i>
          <div class="upload-scale"><span>100</span><span>50</span><span>0</span></div>
        </div>
        <progress class="sr-only" max="100" aria-label="File transfer progress"></progress>`;
      this.fields = Object.fromEntries(
        [...this.querySelectorAll('[data-upload]')].map((el) => [el.dataset.upload, el]),
      );
      this.meter = this.querySelector('progress');
      this.setProgress(this.snapshot ?? {});
    }

    // Call with byte counts from the transport. Approve only after the server confirms.
    setProgress({
      name = '',
      loaded = 0,
      total = 0,
      rate = 0,
      phase = 'Uploading',
      approved = false,
      receipt = '',
    }) {
      if (![loaded, total, rate].every((value) => Number.isFinite(value) && value >= 0)) {
        throw new RangeError('Upload measurements must be finite, nonnegative numbers.');
      }
      this.snapshot = { name, loaded, total, rate, phase, approved, receipt };
      if (!this.fields) return;
      const fields = this.fields;
      const sent = approved ? total : total ? Math.min(loaded, total) : loaded;
      const percent = approved ? 100 : total ? 100 * (sent / total) : 0;
      this.classList.toggle('is-complete', approved);
      this.style.setProperty('--upload-level', percent + '%');
      if (total || approved) this.meter.value = Math.floor(percent);
      else this.meter.removeAttribute('value');
      const status = approved ? 'Approved' : phase;
      if (fields.phase.textContent !== status) fields.phase.textContent = status;
      fields.name.textContent = name;
      fields.receipt.textContent = receipt;
      fields.stats.hidden = !total;
      fields.percent.textContent = Math.floor(percent) + '%';
      fields.bytes.textContent = formatBytes(sent) + ' / ' + formatBytes(total);
      const mbps = (rate * 8) / 1e6;
      fields.rate.textContent = rate ? (mbps < 0.01 ? '<0.01' : Number(mbps.toFixed(2))) + ' Mbps' : '—';
      const seconds = rate && total > sent ? Math.ceil((total - sent) / rate) : 0;
      fields.eta.textContent =
        seconds >= 3600
          ? Math.floor(seconds / 3600) + 'h ' + Math.floor((seconds % 3600) / 60) + 'm'
          : seconds >= 60
            ? Math.floor(seconds / 60) + 'm ' + (seconds % 60) + 's'
            : seconds
              ? seconds + 's'
              : '—';
    }
  }

  function formatBytes(value) {
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const unit = value < 1 ? 0 : Math.min(units.length - 1, Math.floor(Math.log10(value) / 3));
    return Number((value / 1000 ** unit).toFixed(2)) + ' ' + units[unit];
  }

  if (!customElements.get('freeui-upload-hud')) customElements.define('freeui-upload-hud', UploadHud);
})();
