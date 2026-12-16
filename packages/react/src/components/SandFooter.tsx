"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { mountSandFooter } from "#freeui-runtime/sand";

export type SandFooterProps = HTMLAttributes<HTMLElement> & {
  theme?: "system" | "light" | "dark";
};

export function SandFooter({ theme = "system", children, className = "", ...props }: SandFooterProps) {
  const footer = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = footer.current!;
    // The stylesheet resolves bundled image URLs, including a consumer's base path.
    // Reuse those same local images as the renderer's WebGL textures.
    for (const image of element.querySelectorAll<HTMLImageElement>(".footer-art img")) {
      const background = getComputedStyle(image).backgroundImage;
      const url = /^url\("(.*)"\)$/.exec(background)?.[1];
      if (url) image.src = url;
    }
    return mountSandFooter(element);
  }, []);
  return <footer aria-label="Interactive sand landscape" {...props} ref={footer}
    data-theme={theme} className={`freeui-sand-footer site-footer ${className}`}>
    {children && <div className="sand-links">{children}</div>}
    <button className="sand-rake" type="button" aria-label="Rake sand. Move with arrow keys." hidden>Rake sand · ↑ ↓ ← →</button>
    <div className="footer-art" aria-hidden="true">
      <img alt="" className="footer-scene-image hero-day" />
      <img alt="" className="footer-scene-image hero-night" />
    </div>
    <canvas aria-hidden="true" className="footer-sand-canvas" />
    <div aria-hidden="true" className="footer-dither" />
  </footer>;
}
