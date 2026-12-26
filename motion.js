// Scroll progress, portrait parallax and one-time content reveals.
const scrollRoot = document.documentElement;
const scrollBar = document.createElement("div");
scrollBar.className = "scroll-progress";
scrollBar.setAttribute("aria-hidden", "true");
document.body.appendChild(scrollBar);
let scrollScheduled = false;
function paintScroll() { const range = Math.max(1, scrollRoot.scrollHeight - window.innerHeight); scrollBar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / range))})`; scrollRoot.style.setProperty("--portrait-shift", `${Math.min(80, window.scrollY * 0.12)}px`); scrollScheduled = false; }
function scheduleScroll() { if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(paintScroll); } }
window.addEventListener("scroll", scheduleScroll, { passive: true });
window.addEventListener("resize", scheduleScroll);
paintScroll();
const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window;
const revealObserver = motionAllowed ? new IntersectionObserver((entries, observer) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }) : null;
if (revealObserver) { document.querySelectorAll(".section-head, .row, .card, .footer-main").forEach((item, index) => { item.classList.add("reveal"); if (item.matches(".card, .row")) item.style.setProperty("--reveal-delay", `${(index % 3) * 85}ms`); revealObserver.observe(item); }); scrollRoot.classList.add("motion-ready"); }