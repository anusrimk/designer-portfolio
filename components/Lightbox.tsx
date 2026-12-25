"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { getLenis } from "@/lib/smooth-scroll";

// `thumbSizes` must match the `sizes` of the image that was clicked, so the
// browser reuses that file while the large one loads.
export default function Lightbox({
  src,
  alt,
  thumbSizes,
  onClose,
}: {
  src: string;
  alt: string;
  thumbSizes: string;
  onClose: () => void;
}) {
  // Stays mounted while its exit animation plays
  const [closing, setClosing] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setClosing(true), []);

  // Unmount once the 150ms exit (globals.css, .lightbox--closing) has played.
  // A timer rather than animationend, so the overlay can never get stuck
  // covering the page if the event doesn't fire.
  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(onClose, 150);
    return () => clearTimeout(t);
  }, [closing, onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // The close button is the only control, so focus stays on it
      if (e.key === "Tab") e.preventDefault();
    };
    window.addEventListener("keydown", onKey);

    // Lock the page behind the lightbox. Lenis scrolls on wheel input
    // regardless of overflow, so it has to be paused as well.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = getLenis();
    lenis?.stop();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      opener?.focus({ preventScroll: true });
    };
  }, [close]);

  // On <body>, or the page's own stacking context keeps it under the navbar
  return createPortal(
    <div
      className={`lightbox${closing ? " lightbox--closing" : ""}`}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={alt || "Image"}
    >
      <button ref={closeRef} type="button" className="lightbox-close" aria-label="Close">
        ×
      </button>
      <div className="lightbox-image-wrap">
        {/* The clicked image's own file (already cached) shows at once; the
            large version paints over it when it arrives */}
        <Image src={src} alt="" fill sizes={thumbSizes} loading="eager" className="lightbox-image" />
        <Image src={src} alt={alt} fill sizes="90vw" loading="eager" className="lightbox-image" />
      </div>
    </div>,
    document.body
  );
}
