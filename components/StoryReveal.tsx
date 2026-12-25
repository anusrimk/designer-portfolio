"use client";

import { useEffect } from "react";

// Reveals [data-reveal] elements as they scroll into view. Only hides what is
// still below the screen, so nothing flashes, and nothing stays hidden if this
// never runs.
export default function StoryReveal() {
  useEffect(() => {
    const below = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          // Also reveal anything jumped past
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          (target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    for (const el of below) {
      el.dataset.reveal = "hidden";
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of below) el.dataset.reveal = "";
    };
  }, []);

  return null;
}
