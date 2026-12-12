export type Theme = "dark" | "light";
export const THEME_KEY = "armex-theme";
export const THEME_EVENT = "armex-themechange";

/** Corre en <head> antes de pintar: aplica el tema guardado sin parpadeo. Oscuro por defecto. */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t="dark";var c=document.documentElement.classList;c.remove("light","dark");c.add(t);}catch(e){document.documentElement.classList.add("dark");}})();`;

export function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

export function applyTheme(t: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.remove("light", "dark");
  root.classList.add(t);
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {}
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: t }));
  window.setTimeout(() => root.classList.remove("theme-switching"), 600);
}
