// Light/dark theme: <html data-theme="dark"> switches the colour tokens in
// globals.css. Follows the system until the visitor picks one with the navbar
// toggle; that choice is kept in localStorage.
const THEME_KEY = "theme";
const DARK_MEDIA = "(prefers-color-scheme: dark)";

// Runs inline before first paint, so the wrong theme never flashes.
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch{}if(t!=="dark"&&t!=="light")t=matchMedia("${DARK_MEDIA}").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

type Theme = "light" | "dark";

// Used when storage is blocked, so a choice still lasts for this page view
let chosen: Theme | null = null;

function savedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {}
  return chosen;
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  // Elements have different transition times; switch them all in one frame
  root.dataset.themeSwitching = "";
  root.dataset.theme = theme;
  void getComputedStyle(root).color;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => delete root.dataset.themeSwitching);
  });
}

export function isDarkTheme() {
  return document.documentElement.dataset.theme === "dark";
}

export function setTheme(theme: Theme) {
  chosen = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
  applyTheme(theme);
}

export function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  const media = window.matchMedia(DARK_MEDIA);
  const sync = () => applyTheme(savedTheme() ?? (media.matches ? "dark" : "light"));
  // Pages restored by the back button may predate a change made elsewhere
  const onPageShow = (e: PageTransitionEvent) => { if (e.persisted) sync(); };
  media.addEventListener("change", sync);
  window.addEventListener("storage", sync);
  window.addEventListener("pageshow", onPageShow);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", sync);
    window.removeEventListener("storage", sync);
    window.removeEventListener("pageshow", onPageShow);
  };
}
