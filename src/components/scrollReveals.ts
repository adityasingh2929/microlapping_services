import { reducedMotion, subscribeMotion } from "./motion";

// Animate the stationary containers, leaving carousel tracks and dialogs alone.
const targets = `
  .range-heading > *, .product-row-heading, .product-window, .product-row-hint,
  .catalogue-head, .catalogue-layout > nav, .catalogue-search, .catalogue-results,
  .catalogue-grid > article, .catalogue-more, .catalogue-enquiry,
  .services-heading > *, .service-grid > article,
  :is(.prec-copy, .sol-copy, .app-copy, .proc-copy, .co-copy, .reach-copy, .quote-copy) > *,
  .story-scene__stage > .grid > figure, .prec-row, .app-row, .sol-copy + div,
  details[name="engineering-capabilities"], .prec-outro, .app-outro, .sol-outro, .proc-outro,
  .co-video, .co-aside > *, .co-credentials > div, .co-credentials > ul > li,
  .reach-place > *, .reach-world > :is(h3, p, [role="tablist"]),
  .reach-world > [role="tabpanel"] > div, .reach-shows > p, .reach-shows > ul > li,
  #resources-title, .spec-intro, .resource-columns > *, .quote-form,
  .footer-columns > *, .footer-base
`;

export function observeScrollReveals() {
  if (!("IntersectionObserver" in window)) return;
  let stop: (() => void) | undefined;
  function syncMotion() {
    if (reducedMotion()) {
      stop?.();
      stop = undefined;
    } else {
      stop ??= startReveals();
    }
  }
  syncMotion();
  const unsubscribe = subscribeMotion(syncMotion);
  return () => {
    unsubscribe();
    stop?.();
  };
}

function startReveals() {
  const observer = new IntersectionObserver((entries) => {
    let index = 0;
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (!entry.isIntersecting) {
        // Replay on another downward pass, only resetting fully offscreen.
        if (entry.boundingClientRect.top >= innerHeight) element.dataset.reveal = "waiting";
        continue;
      }
      if (element.dataset.reveal !== "waiting") continue;
      // Cap the stagger so jumping to a section never queues a long sequence.
      element.style.setProperty("--reveal-delay", Math.min(index++, 3) * 100 + "ms");
      element.dataset.reveal = "enter";
    }
  });

  function observe(element: HTMLElement) {
    if (element.dataset.reveal) return;
    element.dataset.reveal = "waiting";
    observer.observe(element);
  }

  // Keep the initial viewport and restored scroll positions immediately readable.
  const elements = Array.from(document.querySelectorAll<HTMLElement>(targets));
  elements.filter(el => el.getBoundingClientRect().top >= innerHeight).forEach(el => {
    el.dataset.reveal = "waiting";
  });
  elements.forEach(element => observer.observe(element));

  const grid = document.querySelector(".catalogue-grid");
  const products = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.removedNodes) {
        if (node instanceof HTMLElement && !node.isConnected) observer.unobserve(node);
      }
      for (const node of record.addedNodes) {
        if (node instanceof HTMLElement && node.matches("article")) observe(node);
      }
    }
  });
  if (grid) products.observe(grid, { childList: true });

  function cleanup() {
    observer.disconnect();
    products.disconnect();
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(element => {
      delete element.dataset.reveal;
      element.style.removeProperty("--reveal-delay");
    });
  }
  return cleanup;
}
