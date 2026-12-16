"use client";

import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export type ShopShutterProps = {
  children?: ReactNode;
  sign?: string;
  texture?: string;
  label?: string;
  className?: string;
  onOpen?: () => void;
};

export function ShopShutter({ children, sign, texture, label = "Lift shutter", className = "", onOpen }: ShopShutterProps) {
  const root = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(40);
  const position = useRef(0);
  const viewportHeight = useRef(0);
  const frame = useRef(0);
  const drag = useRef<{ y: number; from: number; moved: boolean; height: number } | null>(null);
  const suppressClick = useRef(false);
  const target = useRef(0);
  const [open, setOpen] = useState(false);
  const contentId = useId();

  function paint(fraction: number, height: number) {
    position.current = fraction;
    const rows = curtain.current!.children;
    const pitch = height / rows.length;
    const radius = pitch * (1.65 + fraction * .65);
    const distance = fraction * (height + radius * Math.PI);
    const tangent = Math.min(distance, radius + .5 * pitch);
    root.current?.style.setProperty("--fu-roll-height", `${tangent + pitch * .1}px`);
    root.current?.style.setProperty("--fu-roll-phase", `${-distance}px`);
    root.current?.style.setProperty("--fu-rise", `${Math.min(distance, height)}px`);
    for (let i = 0; i < rows.length; i++) {
      const slat = rows[i] as HTMLDivElement;
      const center = (i + .5) * pitch;
      const offset = center - distance - tangent;
      if (offset <= -Math.PI * radius) {
        slat.style.visibility = "hidden";
        continue;
      }
      slat.style.visibility = "";
      // Above the tangent, each slat follows the same circular drum by arc length.
      const angle = Math.max(0, -offset / radius);
      const y = tangent + (angle ? -Math.sin(angle) * radius : offset);
      const depth = radius * (Math.cos(angle) - 1);
      slat.style.transform = `translate3d(0,${y - center}px,${depth}px) rotateX(${angle}rad)`;
    }
  }

  function settle(end: number) {
    cancelAnimationFrame(frame.current);
    target.current = end;
    const start = position.current;
    if (end === 0) setOpen(false);
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1250 * Math.abs(end - start);
    const time = performance.now();
    function tick(now: number) {
      const t = duration ? Math.min(1, (now - time) / duration) : 1;
      paint(start + (end - start) * t * t * (3 - 2 * t), viewportHeight.current || root.current!.clientHeight);
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else {
        setOpen(end === 1);
        if (end === 1) onOpen?.();
      }
    }
    tick(time);
  }

  useLayoutEffect(() => {
    const el = root.current!;
    function measure() {
      const height = el.clientHeight;
      if (!height) return;
      viewportHeight.current = height;
      setCount(Math.max(12, Math.min(80, Math.round(height / 17))));
      paint(position.current, height);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);

  useLayoutEffect(() => {
    // Newly mounted slats join the drum at the current lift position.
    paint(position.current, viewportHeight.current);
  }, [count]);

  function pointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(frame.current);
    suppressClick.current = false;
    drag.current = { y: event.clientY, from: position.current, moved: false, height: root.current!.clientHeight };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function pointerMove(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    if (!gesture || !event.isPrimary) return;
    const dy = gesture.y - event.clientY;
    if (Math.abs(dy) > 5) gesture.moved = true;
    if (gesture.moved) paint(Math.max(0, Math.min(1, gesture.from + dy / gesture.height)), gesture.height);
  }
  function pointerEnd(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    const gesture = drag.current;
    if (!gesture || !event.isPrimary) return;
    drag.current = null;
    suppressClick.current = gesture.moved || cancelled;
    if (cancelled) settle(target.current);
    else if (gesture.moved) {
      const change = position.current - gesture.from;
      settle(Math.abs(change) > .08 ? Number(change > 0) : target.current);
    }
  }

  const skin = {
    "--fu-count": count,
    "--fu-sign": sign ? `url(${JSON.stringify(sign)})` : "none",
    "--fu-texture": texture ? `url(${JSON.stringify(texture)})` : "none",
  } as CSSProperties;
  return (
    <div ref={root} className={`fu-shop ${className}`} style={skin} data-open={open}>
      <div className="fu-shop-content" id={contentId} inert={!open}>{children}</div>
      <div className="fu-shop-roll" aria-hidden="true" />
      <div className="fu-shop-curtain" ref={curtain} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <div className="fu-shop-slat" key={i}
            style={{ "--row": i, "--grain-x": `${(i * 37) % 101}%`, "--grain-y": `${(i % 5) * 25}%` } as CSSProperties} />
        ))}
      </div>
      <button className="fu-shop-pull" type="button" aria-expanded={open} aria-controls={contentId}
        onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={event => pointerEnd(event)}
        onPointerCancel={event => pointerEnd(event, true)}
        onClick={event => {
          if (event.detail === 0 || !suppressClick.current) settle(1 - target.current);
          suppressClick.current = false;
        }}>
        <span className="fu-shop-grip" aria-hidden="true" />
        <span className="fu-shop-action"><span aria-hidden="true">{open ? "↓" : "↑"}</span>{open ? "Close shutter" : label}</span>
      </button>
    </div>
  );
}
