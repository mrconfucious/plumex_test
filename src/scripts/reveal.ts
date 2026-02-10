const initReveal = () => {
  const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  for (const el of els) {
    const stagger = el.dataset.stagger ? Number(el.dataset.stagger) : 28;
    el.style.setProperty('--stagger', String(stagger));
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) el.classList.add('is-visible');
      }
    },
    { threshold: 0.2 }
  );

  for (const el of els) io.observe(el);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReveal);
} else {
  initReveal();
}
