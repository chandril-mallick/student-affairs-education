"use client";

import { useEffect } from "react";

/* If any image fails (stale cache / flaky network / deploy still rolling
   out), reload it fresh up to three times with a cache-busting query
   instead of leaving a blank. Also re-checks after window load, for
   images that failed before hydration. */
export default function ImageReload() {
  useEffect(() => {
    const retry = (img: HTMLImageElement) => {
      const tries = Number(img.dataset.retry || "0");
      if (tries >= 3 || !img.src) return;
      img.dataset.retry = String(tries + 1);
      const url = new URL(img.src, window.location.href);
      url.searchParams.set("retry", `${Date.now()}-${tries + 1}`);
      window.setTimeout(() => { img.src = url.toString(); }, 600 * (tries + 1));
    };
    const onError = (e: Event) => {
      if (e.target instanceof HTMLImageElement) retry(e.target);
    };
    const sweep = () => {
      document.querySelectorAll("img").forEach((img) => {
        if (img.complete && img.naturalWidth === 0 && img.src) retry(img);
      });
    };
    document.addEventListener("error", onError, true);
    sweep();
    window.addEventListener("load", sweep);
    const t = window.setTimeout(sweep, 2500);
    return () => {
      document.removeEventListener("error", onError, true);
      window.removeEventListener("load", sweep);
      window.clearTimeout(t);
    };
  }, []);
  return null;
}
