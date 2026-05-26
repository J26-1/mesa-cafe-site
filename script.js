const root = document.documentElement;
const header = document.querySelector("[data-scroll-header]");
const maskTitle = document.querySelector(".mask-title");
const revealItems = document.querySelectorAll(".reveal");

const setScrollState = () => {
  const scrollY = window.scrollY;
  const maxShift = Math.min(74, scrollY * 0.08);
  root.style.setProperty("--mask-y", `${48 + maxShift * 0.12}%`);
  header?.classList.toggle("is-scrolled", scrollY > 18);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", setScrollState, { passive: true });
window.addEventListener(
  "pointermove",
  (event) => {
    if (!maskTitle || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const x = event.clientX / Math.max(window.innerWidth, 1);
    const y = event.clientY / Math.max(window.innerHeight, 1);
    maskTitle.style.backgroundPosition = `${42 + x * 14}% ${42 + y * 18}%`;
  },
  { passive: true }
);

window.addEventListener(
  "pointerleave",
  () => {
    if (maskTitle) {
      maskTitle.style.backgroundPosition = `center var(--mask-y)`;
    }
  },
  { passive: true }
);

setScrollState();
