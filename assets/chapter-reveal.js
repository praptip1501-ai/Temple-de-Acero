/**
 * Homepage chapter entrance. Every chapter below the fold waits hidden ([data-chapter-wait]) and plays the same
 * entrance when it scrolls in ([data-chapter-in]): time line, then heading, then content (styles in config/styles.css,
 * "ONE SCRIPT"). Chapters already on screen at load are left alone, so nothing above the fold blinks or delays.
 * Off for reduced motion and the theme's animation setting.
 */
(() => {
  const root = document.documentElement;
  if (root.dataset.motion === 'off') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const chapters = [...document.querySelectorAll('.chapter:not(.hero, .ticker, .site-footer)')];
  const waiting = chapters.filter((chapter) => chapter.getBoundingClientRect().top > window.innerHeight * 0.9);
  if (!waiting.length) return;

  root.classList.add('chapters-armed');
  for (const chapter of waiting) chapter.setAttribute('data-chapter-wait', '');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const chapter = entry.target;
        chapter.setAttribute('data-chapter-in', '');
        // Next frame, so the transition runs from the hidden state.
        requestAnimationFrame(() => chapter.removeAttribute('data-chapter-wait'));
        observer.unobserve(chapter);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );
  for (const chapter of waiting) observer.observe(chapter);
})();
