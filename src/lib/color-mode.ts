export type ColorMode = "dark" | "light";

export const COLOR_MODE_COOKIE = "krongdevs-color-mode";
export const COLOR_MODE_STORAGE_KEY = "krongdevs:color-mode";
export const DEFAULT_COLOR_MODE: ColorMode = "dark";

export function parseColorMode(value: string | undefined | null): ColorMode {
  if (value === "light" || value === "dark") {
    return value;
  }
  return DEFAULT_COLOR_MODE;
}

/**
 * Tiny inline bootstrap script run in <head> before first paint so there is no
 * light/dark flash while remaining compatible with Next.js cacheComponents.
 */
export const COLOR_MODE_INIT_SCRIPT = `(function(){try{var k="${COLOR_MODE_STORAGE_KEY}",c="${COLOR_MODE_COOKIE}",m=localStorage.getItem(k);if(m!=="light"&&m!=="dark"){var match=document.cookie.match(new RegExp("(?:^|; )"+c+"=(light|dark)"));m=match?match[1]:"${DEFAULT_COLOR_MODE}";}var r=document.documentElement;if(m==="dark"){r.classList.add("dark");r.classList.remove("light");}else{r.classList.add("light");r.classList.remove("dark");}r.dataset.colorMode=m;r.style.colorScheme=m;}catch(e){}})();`;
