/**
 * A spark from a picked module to the object: a small diamond that flies from
 * the element to the centre of the viewport, where the object sits, and is
 * then removed. Purely decorative, and skipped when motion is reduced or the
 * object is only a backdrop (below the desktop layout).
 */
export function launchPulse(from: HTMLElement) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(min-width: 72rem)').matches) return;

  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;

  const dot = document.createElement('span');
  Object.assign(dot.style, {
    position: 'fixed',
    left: `${x}px`,
    top: `${y}px`,
    width: '9px',
    height: '9px',
    marginLeft: '-4.5px',
    marginTop: '-4.5px',
    background: 'var(--color-warm-cream)',
    zIndex: '70',
    pointerEvents: 'none',
  });
  dot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);

  const dx = window.innerWidth / 2 - x;
  const dy = window.innerHeight / 2 - y;

  const flight = dot.animate(
    [
      { transform: 'translate(0, 0) rotate(45deg) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 40}px) rotate(180deg) scale(1.3)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${dx}px, ${dy}px) rotate(270deg) scale(0.3)`, opacity: 0 },
    ],
    { duration: 720, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' },
  );
  flight.finished.then(() => dot.remove(), () => dot.remove());
}
