// "Use default cursor": <html data-cursor="native"> turns the wand and snitch
// off (see Custom Cursor in globals.css). The choice is kept in localStorage.
export const CURSOR_KEY = "cursor:native";

// Runs inline before first paint, so a saved choice never flashes the wand.
export const cursorPreferenceScript = `try{if(localStorage.getItem("${CURSOR_KEY}")==="1")document.documentElement.dataset.cursor="native"}catch{}`;

export function isNativeCursor() {
  return document.documentElement.dataset.cursor === "native";
}

export function setNativeCursor(native: boolean) {
  if (native) document.documentElement.dataset.cursor = "native";
  else delete document.documentElement.dataset.cursor;
  try {
    if (native) localStorage.setItem(CURSOR_KEY, "1");
    else localStorage.removeItem(CURSOR_KEY);
  } catch {
    // Storage blocked: the choice still applies to this page view
  }
}

export function subscribeToCursor(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-cursor"] });
  return () => observer.disconnect();
}

// Same conditions as the media query around the cursor rules in globals.css
const CURSOR_MEDIA =
  "(hover: hover) and (pointer: fine) and (forced-colors: none) and (prefers-contrast: no-preference)";

export function canUseCustomCursor() {
  return !isNativeCursor() && window.matchMedia(CURSOR_MEDIA).matches;
}

export function subscribeToCustomCursor(onChange: () => void) {
  const media = window.matchMedia(CURSOR_MEDIA);
  media.addEventListener("change", onChange);
  const unsubscribe = subscribeToCursor(onChange);
  return () => {
    media.removeEventListener("change", onChange);
    unsubscribe();
  };
}
