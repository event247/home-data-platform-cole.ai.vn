const metrics = document.querySelector('.case-metrics');

if (metrics && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const counters = [...metrics.querySelectorAll('[data-count]')];
  const duration = 2000;

  function startCounters() {
    const startedAt = performance.now();

    function draw(now) {
      const progress = Math.min(1, Math.max(0, (now - startedAt) / duration));
      const eased = 1 - (1 - progress) ** 2;
      for (const counter of counters) {
        const target = Number(counter.dataset.count);
        counter.textContent = Math.floor(target * eased) + counter.dataset.suffix;
      }
      if (progress < 1) requestAnimationFrame(draw);
    }

    draw(startedAt);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      startCounters();
    }, { threshold: 0.2 });
    observer.observe(metrics);
  } else {
    startCounters();
  }
}
