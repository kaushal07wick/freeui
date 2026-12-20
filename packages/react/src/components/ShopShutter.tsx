"use client";

import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export type ShopShutterProps = {
  children?: ReactNode;
  caption?: ReactNode;
  sign?: string;
  texture?: string;
  label?: string;
  className?: string;
  onOpen?: () => void;
};

export function ShopShutter({ children, caption, sign, texture, label = "Lift shutter", className = "", onOpen }: ShopShutterProps) {
  const root = useRef<HTMLDivElement>(null);
  const door = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(40);
  const position = useRef(0);
  const viewportHeight = useRef(0);
  const travel = useRef(0);
  const bentRows = useRef({ first: 0, end: 0 });
  const frame = useRef(0);
  const drag = useRef<{ y: number; from: number; moved: boolean; time: number; velocity: number } | null>(null);
  const swipe = useRef<{ clientX: number; clientY: number } | null>(null);
  const suppressClick = useRef(false);
  const target = useRef(0);
  const [open, setOpen] = useState(false);
  const contentId = useId();

  function paint(fraction: number, height: number) {
    position.current = fraction;
    const rows = curtain.current!.children;
    const pitch = height / rows.length;
    const radius = pitch * 2.6;
    const distance = fraction * travel.current;
    const tangent = Math.min(distance, pitch * 1.15);
    door.current!.style.transform = `translate3d(0, ${-distance}px, 0)`;
    if (!pitch) return;
    // The flat face travels as one layer. Update only the slats touching or leaving the roller.
    const first = Math.max(0, Math.ceil((distance + tangent - Math.PI * radius / 2) / pitch - .5));
    const end = Math.min(rows.length, Math.ceil((distance + tangent) / pitch - .5));
    for (let i = bentRows.current.first; i < Math.min(bentRows.current.end, rows.length); i++) {
      if (i < first || i >= end) (rows[i] as HTMLElement).style.removeProperty("transform");
    }
    bentRows.current.first = first;
    bentRows.current.end = end;
    for (let i = first; i < end; i++) {
      const slat = rows[i] as HTMLDivElement;
      const center = (i + .5) * pitch;
      const offset = center - distance - tangent;
      const angle = -offset / radius;
      const bend = -Math.sin(angle) * radius - offset;
      slat.style.transform = `translateY(${bend}px) rotateX(${angle}rad)`;
    }
  }

  function settle(end: number, velocity = 0) {
    cancelAnimationFrame(frame.current);
    target.current = end;
    const start = position.current;
    if (end === 0) setOpen(false);
    const delta = end - start;
    const fullDuration = Math.min(1040, 430 + travel.current * .6) * (end ? 1 : .9);
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : fullDuration * Math.sqrt(Math.abs(delta));
    const slope = delta ? Math.max(0, Math.min(3, velocity * duration / delta)) : 0;
    const time = performance.now();
    function tick(now: number) {
      const t = duration ? Math.max(0, Math.min(1, (now - time) / duration)) : 1;
      // A minimum-jerk lift starts and lands gently. A released drag carries its speed into the roll.
      const eased = t ** 3 * (10 - 15 * t + 6 * t * t) + slope * t * (1 - t) ** 3;
      paint(start + delta * eased, viewportHeight.current);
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
      travel.current = door.current!.offsetHeight + 2;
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

  useLayoutEffect(() => {
    if (open) return;
    const el = root.current!;
    function onWheel(event: WheelEvent) {
      if (event.defaultPrevented || event.ctrlKey || drag.current || event.deltaY <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      if (!target.current) settle(1);
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  function pointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(frame.current);
    suppressClick.current = false;
    drag.current = { y: event.clientY, from: position.current, moved: false, time: event.timeStamp, velocity: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function pointerMove(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    if (!gesture || !event.isPrimary) return;
    const dy = gesture.y - event.clientY;
    if (Math.abs(dy) > 5) gesture.moved = true;
    if (!gesture.moved) return;
    const next = Math.max(0, Math.min(1, gesture.from + dy / travel.current));
    const elapsed = event.timeStamp - gesture.time;
    if (elapsed > 0) gesture.velocity = (next - position.current) / elapsed;
    gesture.time = event.timeStamp;
    paint(next, viewportHeight.current);
  }
  function pointerEnd(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    const gesture = drag.current;
    if (!gesture || !event.isPrimary) return;
    drag.current = null;
    suppressClick.current = gesture.moved || cancelled;
    if (cancelled) settle(target.current);
    else if (gesture.moved) {
      const change = position.current - gesture.from;
      const velocity = event.timeStamp - gesture.time < 80 ? gesture.velocity : 0;
      settle(Math.abs(change) > .08 ? Number(change > 0) : target.current, velocity);
    }
  }

  const skin = {
    "--fu-count": count,
    "--fu-sign": sign ? `url(${JSON.stringify(sign)})` : "none",
    "--fu-texture": texture ? `url(${JSON.stringify(texture)})` : "none",
  } as CSSProperties;
  return (
    <div ref={root} className={`fu-shop ${className}`} style={skin} data-open={open}
      onTouchStart={event => {
        const onHandle = (event.target as Element).closest(".fu-shop-pull");
        swipe.current = !open && !onHandle && event.touches.length === 1 ? event.touches[0] : null;
      }}
      onTouchCancel={() => { swipe.current = null; }}
      onTouchEnd={event => {
        const start = swipe.current;
        swipe.current = null;
        if (!start || target.current) return;
        const touch = event.changedTouches[0];
        const lift = start.clientY - touch.clientY;
        if (lift >= 32 && lift > Math.abs(touch.clientX - start.clientX)) settle(1);
      }}>
      <div className="fu-shop-content" id={contentId} inert={!open}>{children}</div>
      <div className="fu-shop-door" ref={door}>
        <div className="fu-shop-curtain" ref={curtain} aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <div className="fu-shop-slat" key={i}
              style={{ "--row": i, "--grain-x": `${(i * 37) % 101}%`, "--grain-y": `${(i % 5) * 25}%` } as CSSProperties} />
          ))}
        </div>
        {caption != null && <div className="fu-shop-caption" inert={open}>{caption}</div>}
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
    </div>
  );
}
