/**
 * One smooth open/close for every collapsible on the site: any <details data-accordion>.
 * The <details> stays native (keyboard, find-in-page and no-JS all work); this
 * animates its height between closed and open and fades the content up on open.
 * Opening eases out slowly, closing is quicker. With data-accordion-group, opening
 * one closes the open one beside it (same parent) at the same moment.
 * While closing the row carries .is-closing and data-closing="true" so icons can
 * turn back right away. Skipped for reduced motion or html[data-motion='off'].
 */
(() => {
  if (window.__accordionReady) return;
  window.__accordionReady = true;

  const OPEN = { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };
  const CLOSE = { duration: 420, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' };
  const running = new WeakMap();

  const motionOff = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.motion === 'off';

  const isClosing = (details) => details.classList.contains('is-closing');

  const setClosing = (details, closing) => {
    details.classList.toggle('is-closing', closing);
    details.dataset.closing = String(closing);
  };

  const animate = (details, opening, timing = opening ? OPEN : CLOSE) => {
    const summary = details.querySelector(':scope > summary');
    const content = [...details.children].filter((child) => child !== summary);
    const startHeight = details.getBoundingClientRect().height;

    running.get(details)?.cancel();
    setClosing(details, !opening);

    if (opening) details.open = true;
    const styles = getComputedStyle(details);
    const borders = parseFloat(styles.borderTopWidth) + parseFloat(styles.borderBottomWidth);
    const endHeight = (opening ? details.scrollHeight : summary.getBoundingClientRect().height) + borders;

    details.style.overflow = 'hidden';
    const animation = details.animate({ height: [`${startHeight}px`, `${endHeight}px`] }, timing);
    running.set(details, animation);

    content.forEach((el) =>
      el.animate(
        opening
          ? { opacity: [0, 1], transform: ['translateY(0.75rem)', 'translateY(0)'] }
          : { opacity: [1, 0], transform: ['translateY(0)', 'translateY(-0.25rem)'] },
        opening ? { ...OPEN, delay: 80, fill: 'backwards' } : { ...CLOSE, duration: 260, fill: 'forwards' }
      )
    );

    animation.onfinish = () => {
      if (!opening) details.open = false;
      setClosing(details, false);
      details.style.overflow = '';
      content.forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
      running.delete(details);
    };
    animation.oncancel = () => {
      details.style.overflow = '';
    };
  };

  /** Open rows in the same group beside this one. */
  const openSiblings = (details) => {
    const group = details.dataset.accordionGroup;
    if (!group) return [];
    return [...details.parentElement.children].filter(
      (item) =>
        item !== details &&
        item.matches('details[open]') &&
        item.dataset.accordionGroup === group &&
        !isClosing(item)
    );
  };

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const summary = target?.closest('details[data-accordion] > summary');
    if (!summary) return;
    const details = summary.parentElement;
    const opening = !details.open || isClosing(details);

    if (motionOff() || typeof details.animate !== 'function') {
      if (opening) openSiblings(details).forEach((item) => (item.open = false));
      return;
    }

    event.preventDefault();
    if (opening) {
      openSiblings(details).forEach((item) => animate(item, false, OPEN));
    }
    animate(details, opening);
  });
})();
