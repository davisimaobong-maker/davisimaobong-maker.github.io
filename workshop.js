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

const pins = [...document.querySelectorAll('.equipment-pin')];
for (const pin of pins) {
  const panel = document.getElementById(pin.dataset.part);
  pin.hidden = false;
  pin.addEventListener('click', () => {
    panel.open = true;
    panel.querySelector('summary').focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'nearest' });
  });
  panel.addEventListener('toggle', () => pin.setAttribute('aria-pressed', String(panel.open)));
}
