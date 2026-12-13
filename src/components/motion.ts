const key = "amardeep:full-motion";
export const motionQuery = "(prefers-reduced-motion: reduce)";

// A local preview link can opt in without changing device accessibility settings.
// Keep the earlier product-detail preview link working as well.
export function fullMotion() {
  if (process.env.NODE_ENV === "development") {
    const params = new URLSearchParams(location.search);
    if (params.get("motion") === "full" || params.get("productMotion") === "full") return true;
  }
  try { return sessionStorage.getItem(key) === "true"; }
  catch { return false; }
}

export function reducedMotion() {
  return matchMedia(motionQuery).matches && !fullMotion();
}

export function toggleMotion() {
  const enable = !fullMotion();
  const url = new URL(location.href);
  url.searchParams.delete("motion");
  url.searchParams.delete("productMotion");
  if (enable && process.env.NODE_ENV === "development") url.searchParams.set("motion", "full");
  history.replaceState(history.state, "", url);
  try {
    if (enable) sessionStorage.setItem(key, "true");
    else sessionStorage.removeItem(key);
  } catch { /* The local preview link also works with storage disabled. */ }
  window.dispatchEvent(new Event(key));
}

export function subscribeMotion(update: () => void) {
  const media = matchMedia(motionQuery);
  media.addEventListener("change", update);
  window.addEventListener(key, update);
  window.addEventListener("popstate", update);
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener(key, update);
    window.removeEventListener("popstate", update);
  };
}
