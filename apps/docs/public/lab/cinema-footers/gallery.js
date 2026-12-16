if (!customElements.get('freeui-footer-gallery')) {
  class FooterGallery extends HTMLElement {
    connectedCallback() {
      // Deferred scripts and React both mount the contents links before this frame.
      if (!this.hasAttribute("data-docs")) this.start = requestAnimationFrame(() => this.mount());
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.start);
      this.stop?.();
      this.stop = undefined;
    }

    mount() {
      const nav = this.querySelector('nav');
      if (!nav || this.stop) return;
      const links = [...nav.querySelectorAll('a')];
      const destinations = links.map(link => link.href);
      const sections = document.createElement('div');
      sections.className = 'footer-editions';
      const events = new AbortController();
      const sizes = new Set();
      const initialHash = location.hash;
      let pending = links.length;
      let followInitialHash = Boolean(initialHash);
      for (const type of ['wheel', 'pointerdown', 'keydown']) {
        window.addEventListener(type, () => { followInitialHash = false; }, { once: true, passive: true, signal: events.signal });
      }
      const alignInitialSection = () => {
        if (followInitialHash && location.hash === initialHash && this.isConnected) {
          document.getElementById(initialHash.slice(1))?.scrollIntoView();
        }
      };
      const updateSize = (frame, doc) => {
        const footer = doc.querySelector('footer');
        if (!footer) return;
        // External links open outside the gallery so its local preview stays intact.
        for (const link of footer.querySelectorAll('a[href^="https:"]')) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        const fit = () => {
          const height = Math.ceil(footer.getBoundingClientRect().height);
          if (height > 0 && frame.height !== String(height)) frame.height = String(height);
        };
        const resize = new ResizeObserver(fit);
        resize.observe(footer);
        sizes.add(resize);
        fit();
      };
      for (const link of links) {
        const url = new URL(link.href);
        const file = url.pathname.split('/').pop();
        const section = document.createElement('section');
        section.id = file.replace(/\.html$/, '');
        link.dataset.sourceFile = file;
        link.setAttribute('href', '#' + section.id);
        const header = section.appendChild(document.createElement('header'));
        const title = header.appendChild(document.createElement('h2'));
        title.textContent = link.textContent;
        const source = header.appendChild(document.createElement('a'));
        source.href = url.href;
        source.dataset.sourceFile = file;
        source.textContent = this.hasAttribute('data-docs') ? 'View code' : 'Open footer';
        source.setAttribute('aria-label', source.textContent + ' for ' + title.textContent);
        const frame = section.appendChild(document.createElement('iframe'));
        frame.title = title.textContent;
        frame.height = '480';
        frame.addEventListener('load', () => {
          const doc = frame.contentDocument;
          if (section.id !== 'marquee-reveal' && doc) updateSize(frame, doc);
          Promise.resolve(doc?.fonts.ready).then(() => {
            if (--pending === 0) requestAnimationFrame(alignInitialSection);
          });
        }, { once: true, signal: events.signal });
        frame.src = url.href;
        sections.append(section);
      }
      this.append(sections);
      const editions = [...sections.children];
      alignInitialSection();
      const sync = () => {
        if (!sections.getClientRects().length) return;
        const guide = Math.min(innerHeight * 0.28, 200);
        const last = editions.at(-1).getBoundingClientRect();
        const index = last.bottom <= innerHeight + 1
          ? editions.length - 1 : editions.findLastIndex(section => section.getBoundingClientRect().top <= guide);
        for (const [i, link] of links.entries()) {
          if (i === Math.max(index, 0)) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        }
      };
      let scheduled = 0;
      const schedule = () => {
        cancelAnimationFrame(scheduled);
        scheduled = requestAnimationFrame(sync);
      };
      document.addEventListener('scroll', schedule, { capture: true, passive: true, signal: events.signal });
      window.addEventListener('resize', schedule, { signal: events.signal });
      const gallerySize = new ResizeObserver(schedule);
      gallerySize.observe(sections);
      sync();
      this.stop = () => {
        events.abort();
        cancelAnimationFrame(scheduled);
        sizes.forEach(observer => observer.disconnect());
        gallerySize.disconnect();
        sections.remove();
        for (const [index, link] of links.entries()) {
          link.href = destinations[index];
          link.removeAttribute('aria-current');
        }
      };
    }
  }
  customElements.define('freeui-footer-gallery', FooterGallery);
}
