// @ts-nocheck
import { useEffect, useRef } from 'react';

const CARDS = '.fr-case, .fr-caps > *, .fr-cert, .fr-facts > *';
const HOT = 'a, button, input, textarea, select, label, .fr-case, .fr-cert';
const SCRAMBLE = '.fr-head__title';
const GLYPHS = '!<>-_\\/[]{}=+*^?#01';

function scramble(el) {
  if (el.dataset.busy) return;
  const text = el.dataset.text || (el.dataset.text = el.textContent);
  el.dataset.busy = '1';
  let f = 0; const total = 18;
  const tick = () => {
    f++;
    el.textContent = text.split('').map((c, i) =>
      c === ' ' || i < (f / total) * text.length ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join('');
    if (f < total) requestAnimationFrame(tick); else { el.textContent = text; delete el.dataset.busy; }
  };
  tick();
}

export default function Effects() {
  const dot = useRef(null), ring = useRef(null), glow = useRef(null);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;

    // Headings decode once when scrolled into view (all devices)
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { if (!reduce) scramble(e.target); io.unobserve(e.target); }
    }), { threshold: 0.6 });
    document.querySelectorAll(SCRAMBLE).forEach((el) => io.observe(el));

    // Scroll progress line
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      h.style.setProperty('--fx-progress', String(p));
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    // Touch: soft ripple where tapped
    const onTap = (e) => {
      if (fine || reduce) return;
      const r = document.createElement('span');
      r.className = 'fx-tap';
      r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 600);
    };
    addEventListener('pointerdown', onTap);

    let raf, cleanupFine = () => {};
    if (fine && !reduce) {
      document.documentElement.classList.add('fx-cursor');
      let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
      const move = (e) => {
        mx = e.clientX; my = e.clientY;
        dot.current.style.transform = `translate(${mx}px, ${my}px)`;
        glow.current.style.transform = `translate(${mx}px, ${my}px)`;
        const card = e.target.closest?.(CARDS);
        if (card) {
          const b = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${mx - b.left}px`);
          card.style.setProperty('--my', `${my - b.top}px`);
        }
        const btn = e.target.closest?.('.fr-btn');
        document.querySelectorAll('.fr-btn').forEach((b2) => { if (b2 !== btn) b2.style.transform = ''; });
        if (btn) {
          const b = btn.getBoundingClientRect();
          btn.style.transform = `translate(${(mx - b.left - b.width / 2) * 0.18}px, ${(my - b.top - b.height / 2) * 0.3}px)`;
        }
        ring.current.classList.toggle('is-hot', !!e.target.closest?.(HOT));
      };
      const loop = () => {
        rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
        ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
        raf = requestAnimationFrame(loop);
      };
      const down = () => ring.current.classList.add('is-down');
      const up = () => ring.current.classList.remove('is-down');
      const leave = () => document.documentElement.classList.add('fx-out');
      const enter = () => document.documentElement.classList.remove('fx-out');
      const over = (e) => { const h = e.target.closest?.(SCRAMBLE); if (h) scramble(h); };
      addEventListener('pointermove', move);
      addEventListener('pointerdown', down); addEventListener('pointerup', up);
      document.addEventListener('mouseleave', leave); document.addEventListener('mouseenter', enter);
      addEventListener('mouseover', over);
      loop();
      cleanupFine = () => {
        document.documentElement.classList.remove('fx-cursor');
        removeEventListener('pointermove', move);
        removeEventListener('pointerdown', down); removeEventListener('pointerup', up);
        document.removeEventListener('mouseleave', leave); document.removeEventListener('mouseenter', enter);
        removeEventListener('mouseover', over);
        cancelAnimationFrame(raf);
      };
    }
    return () => {
      io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('pointerdown', onTap); cleanupFine();
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="fx-progress" />
      <div className="fx-glow" ref={glow} />
      <div className="fx-ring" ref={ring} />
      <div className="fx-dot" ref={dot} />
    </div>
  );
}
