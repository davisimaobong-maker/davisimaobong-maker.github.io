const walkthrough = document.querySelector('.workshop-film video');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (walkthrough && !reduced.matches) {
  const viewer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    viewer.disconnect();
    walkthrough.play().catch(() => {});
  }, { threshold: 0.45 });
  viewer.observe(walkthrough);
}
