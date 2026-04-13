/**
 * Scroll-triggered Animate.css (https://animate.style/) — adds classes when elements enter the viewport.
 * Respects prefers-reduced-motion (no classes added; content stays visible).
 */
function reveal(el: HTMLElement): void {
  const anim = el.dataset.animate || "fadeInUp";
  const delay = el.dataset.animateDelay;
  if (delay) {
    el.style.setProperty("--animate-delay", delay);
  }
  el.classList.add("animate__animated", `animate__${anim}`, "animate__faster");
}

function isAlreadyInView(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh * 0.92 && rect.bottom > 0;
}

function initScrollAnimate(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const nodes = document.querySelectorAll<HTMLElement>("[data-animate]");
  if (!nodes.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        reveal(el);
        observer.unobserve(el);
      }
    },
    { root: null, rootMargin: "0px 0px -6% 0px", threshold: 0.12 }
  );

  nodes.forEach((n) => {
    if (isAlreadyInView(n)) {
      reveal(n);
    } else {
      observer.observe(n);
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollAnimate);
} else {
  initScrollAnimate();
}
