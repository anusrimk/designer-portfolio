"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

// Same conditions as the media query around the cursor rules in globals.css
const CURSOR_MEDIA =
  "(hover: hover) and (pointer: fine) and (forced-colors: none) and (prefers-contrast: no-preference)";

const canUseCustomCursor = () => window.matchMedia(CURSOR_MEDIA).matches;

function subscribeToCursorMedia(onChange: () => void) {
  const media = window.matchMedia(CURSOR_MEDIA);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

// Anything that swaps the wand for the snitch. Keep in step with the
// cursor: none list in globals.css.
const HOVER_SELECTOR =
  "a[href], button, [role='button'], summary, label, input[type='checkbox'], [data-cursor='hover']";

// Draws the wand and snitch exactly at the pointer. Browsers replace large CSS
// cursor images whenever they like (near window edges, for one), so the pair
// can't rely on them. Where an element needs its own system cursor (text
// fields, disabled controls), ours steps aside.
export default function CustomCursor() {
  const enabled = useSyncExternalStore(subscribeToCursorMedia, canUseCustomCursor, () => false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current;
    if (!enabled || !cursor) return;

    const root = document.documentElement;
    const controller = new AbortController();
    const opts = { passive: true, signal: controller.signal };
    let x = 0, y = 0;
    let inside = false;
    let scrollFrame = 0;

    const hide = () => {
      inside = false;
      delete cursor.dataset.state;
    };

    const update = (target: Element | null) => {
      // Computed style says whether the system cursor is hidden here
      if (!target || getComputedStyle(target).cursor !== "none") delete cursor.dataset.state;
      else cursor.dataset.state = target.closest(HOVER_SELECTOR) ? "snitch" : "wand";
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return hide();
      x = e.clientX;
      y = e.clientY;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (e.type === "pointerover" || !inside) {
        inside = true;
        // Only now is it safe to hide the system cursor
        root.dataset.cursorActive = "";
        update(e.target as Element | null);
      }
    };

    // Scrolling moves the page under a still pointer
    const onScroll = () => {
      if (!inside || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        if (inside) update(document.elementFromPoint(x, y));
      });
    };

    const start = () => {
      if (controller.signal.aborted) return;
      window.addEventListener("pointermove", onPointer, opts);
      window.addEventListener("pointerover", onPointer, opts);
      window.addEventListener("scroll", onScroll, opts);
      window.addEventListener("dragstart", hide, opts);
      root.addEventListener("pointerleave", hide, opts);
      window.addEventListener("keydown", (e) => { if (e.key === "Tab") hide(); }, opts);
    };

    // If either image fails to load, the system cursor simply stays
    Promise.all([...cursor.querySelectorAll("img")].map((img) => img.decode())).then(start, () => {});

    return () => {
      controller.abort();
      cancelAnimationFrame(scrollFrame);
      delete root.dataset.cursorActive;
    };
  }, [enabled]);

  if (!enabled) return null;

  /* eslint-disable @next/next/no-img-element -- tiny fixed-size art with its own 2x */
  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <img className="cursor-wand" src="/cursors/wand.png" srcSet="/cursors/wand@2x.png 2x" width={48} height={48} alt="" draggable={false} />
      <img className="cursor-snitch" src="/cursors/snitch.png" srcSet="/cursors/snitch@2x.png 2x" width={48} height={48} alt="" draggable={false} />
    </div>
  );
}
