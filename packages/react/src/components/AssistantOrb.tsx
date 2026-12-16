"use client";

/*
 * Adapted from Bencho Eye tracker (https://bencho.dev/blocks/eye-tracker).
 * MIT License, Copyright (c) 2026 Lorenzo Cabra
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
import { useEffect, useRef, useState } from "react";

const resting = { healthy: "happy", attention: "happy", unavailable: "crying", loading: "thinking" } as const;
export type AssistantOrbStatus = keyof typeof resting;
const reactions = ["giggling", "laughing", "happy", "sad", "crying", "thinking"] as const;
const mouths = {
  happy: "M41 63 Q50 74 59 63",
  sad: "M42 68 Q50 58 58 68",
  giggling: "M42 63 Q48 70 58 61 Q54 75 47 69 Z",
  laughing: "M38 60 Q50 66 62 60 Q60 77 50 77 Q40 77 38 60 Z",
  crying: "M42 69 Q45 59 50 64 Q56 57 59 69 Q51 65 42 69 Z",
  thinking: "M48 66 Q54 68 61 63",
};

export type AssistantOrbEmotion = keyof typeof mouths;
export type AssistantOrbProps = {
  status?: AssistantOrbStatus;
  /** Resting expression between interactions. Loading always shows thinking. */
  emotion?: AssistantOrbEmotion;
};

export function AssistantOrb({ status = "healthy", emotion }: AssistantOrbProps) {
  const [reaction, setReaction] = useState<AssistantOrbEmotion | null>(null);
  const face = useRef<HTMLButtonElement>(null);
  const next = useRef(0);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const busy = status === "loading";
  useEffect(() => {
    setReaction(null);
    return () => clearTimeout(timeout.current);
  }, [status, emotion]);
  useEffect(() => {
    const node = face.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0, y = 0, frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      node.style.removeProperty("--fu-gaze-x");
      node.style.removeProperty("--fu-gaze-y");
    };
    const paint = () => {
      frame = 0;
      const bounds = node.getBoundingClientRect();
      if (!bounds.width || bounds.bottom < 0 || bounds.top > innerHeight) return;
      const dx = x - bounds.left - bounds.width / 2;
      const dy = y - bounds.top - bounds.height / 2;
      const distance = Math.hypot(dx, dy, bounds.width * .65);
      node.style.setProperty("--fu-gaze-x", (9 * dx / distance).toFixed(2) + "px");
      node.style.setProperty("--fu-gaze-y", (7 * dy / distance).toFixed(2) + "px");
    };
    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch" || motion.matches) return;
      x = event.clientX; y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", follow, { passive: true, capture: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      window.removeEventListener("pointermove", follow, true);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
      reset();
    };
  }, []);
  const expression = busy ? resting.loading : reaction ?? emotion ?? resting[status];
  const smilingEyes = expression === "laughing" || expression === "giggling";
  const react = () => {
    clearTimeout(timeout.current);
    setReaction(reactions[next.current]);
    next.current = (next.current + 1) % reactions.length;
    timeout.current = setTimeout(() => setReaction(null), 2600);
  };

  const greet = () => {
    clearTimeout(timeout.current);
    setReaction("giggling");
    timeout.current = setTimeout(() => {
      setReaction("laughing");
      timeout.current = setTimeout(() => setReaction(null), 1400);
    }, 750);
  };
  return <div className="fu-orb-stage">
    <div className="fu-orb-rings" aria-hidden="true"><span /><span /><span /><span /></div>
    <button ref={face} type="button" className="fu-orb" data-expression={expression} aria-disabled={busy || undefined} onClick={busy ? undefined : react}
      onPointerEnter={event => { if (!busy && event.pointerType !== "touch") greet(); }}
      onPointerLeave={() => { clearTimeout(timeout.current); setReaction(null); }}
      aria-label="Play with Orion">
      <span className="fu-orb-body" aria-hidden="true">
        <svg className="fu-orb-features" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <g className="fu-orb-gaze">
            {expression === "thinking" && <path d="M28 30 Q33 24 40 27" strokeWidth="3.5" />}
            {[35, 65].map(x => <g key={x} transform={`translate(${x} 44)`}>
              <g className="fu-orb-eye">{smilingEyes
                ? <path d="M-6 2 Q0 -6 6 2" />
                : <><rect x="-5" y="-8" width="10" height="16" rx="5" fill="currentColor" stroke="none" /><circle cx="-1" cy="-4" r="1.5" fill="white" stroke="none" /></>}</g>
              {expression === "crying" && <path className="fu-orb-tear" d="M3 9 Q-4 17 2 19 Q9 18 3 9Z" />}
            </g>)}
          </g>
          <g className="fu-orb-lips">
            <path key={expression} className="fu-orb-mouth" d={mouths[expression]} fill={smilingEyes || expression === "crying" ? "currentColor" : "none"} />
          </g>
        </svg>
      </span>
    </button>
    <span className="fu-orb-announcement" aria-live="polite">Orion is {expression}.</span>
  </div>;
}
