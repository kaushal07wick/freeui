"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import type { PondController, PondLook } from "#freeui-runtime/koi";

export type KoiPondProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  look?: PondLook;
  backdrop?: string;
  interactive?: boolean;
  label?: string;
};

export function KoiPond({ look = "natural", backdrop, interactive = true, label = "Feed the koi", className = "", ...props }: KoiPondProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pond, setPond] = useState<PondController | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let version = 0;
    let instance: PondController | null = null;
    function stop() {
      version++;
      instance?.destroy();
      instance = null;
    }
    async function start() {
      stop();
      setPond(null);
      if (motion.matches) return;
      const generation = version;
      try {
        const { mountKoiPond } = await import("#freeui-runtime/koi");
        if (generation !== version || !canvas.current) return;
        instance = mountKoiPond(canvas.current, { look: "natural", interactive });
        setPond(instance);
      } catch {
        // The artwork remains visible when the browser cannot create a renderer.
      }
    }
    void start();
    motion.addEventListener("change", start);
    return () => { motion.removeEventListener("change", start); stop(); };
  }, [interactive]);

  useEffect(() => { pond?.setLook(look); }, [look, pond]);
  useEffect(() => {
    void pond?.setBackdrop(backdrop ?? null).catch(() => {
      // Restore the procedural water if the supplied image fails or disallows CORS.
      void pond.setBackdrop(null);
    });
  }, [backdrop, pond]);

  const active = Boolean(pond && interactive);
  return <div {...props} className={`freeui-koi-pond ${className}`} data-look={look}>
    <canvas ref={canvas} data-ready={Boolean(pond)} aria-hidden={!active} role={active ? "button" : undefined}
      tabIndex={active ? 0 : -1} aria-label={active ? label : undefined} onKeyDown={(event) => {
        if (active && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          pond?.feed();
        }
      }} />
  </div>;
}
