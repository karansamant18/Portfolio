'use client';

import { useEffect, useRef } from 'react';

const SPACING = 32;
const BASE_RADIUS = 1.3;
const REACH = 120; // cursor influence radius in px
const PUSH = 9; // max px a dot is nudged away from the cursor
const GROW = 1.9; // extra dot radius at the cursor
const TEXT_PAD = 12; // dots closer than this to a line of text are left out
const WIDE_PAD = 20; // roomier margin inside sections that opt in with data-dots-wide
const MARKER_PAD = 28; // extra room on the left of list items for their bullet markers
const ROW_KEY = 1024; // cell key = row * ROW_KEY + column

type RGB = [number, number, number];

const readRgb = (styles: CSSStyleDeclaration, name: string): RGB => {
  const parts = styles.getPropertyValue(name).trim().split(/\s+/).map(Number);
  return parts.length === 3 && parts.every((n) => !Number.isNaN(n)) ? (parts as RGB) : [160, 170, 175];
};

/** Fixed dot-grid backdrop. Dots near the pointer swell and ease away; idle frames stop drawing. */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let base: RGB = [195, 206, 211];
    let hot: RGB = [111, 127, 138];
    let raf = 0;

    // Pointer target and smoothed pointer; strength fades the effect in and out.
    const target = { x: -1000, y: -1000, strength: 0 };
    const smooth = { x: -1000, y: -1000, strength: 0 };
    let pressed = false;

    // Grid cells covered by text. Document-space cells scroll with the page; the sticky header
    // is tracked in viewport space.
    let blocked = new Set<number>();
    let headerRects: Array<[number, number, number, number]> = [];
    let collectTimers: number[] = [];

    const collectText = () => {
      const next = new Set<number>();
      const header: Array<[number, number, number, number]> = [];
      const scrollY = window.scrollY;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const tag = node.parentElement?.tagName;
          return tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT'
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT;
        },
      });
      const range = document.createRange();
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        range.selectNodeContents(node);
        const parent = node.parentElement;
        const inHeader = !!parent?.closest('header');
        const pad = parent?.closest('[data-dots-wide]') ? WIDE_PAD : TEXT_PAD;
        const markerPad = parent?.closest('li') ? MARKER_PAD : 0;
        for (const r of Array.from(range.getClientRects())) {
          if (r.width < 1 || r.height < 1) continue;
          const left = r.left - pad - markerPad;
          const right = r.right + pad;
          const top = r.top - pad;
          const bottom = r.bottom + pad;
          if (inHeader) {
            header.push([left, top, right, bottom]);
            continue;
          }
          const iMin = Math.ceil((left - SPACING / 2) / SPACING);
          const iMax = Math.floor((right - SPACING / 2) / SPACING);
          const kMin = Math.ceil((top + scrollY) / SPACING);
          const kMax = Math.floor((bottom + scrollY) / SPACING);
          for (let k = kMin; k <= kMax; k++) {
            for (let i = iMin; i <= iMax; i++) next.add(k * ROW_KEY + i);
          }
        }
      }
      // Vertical rails (e.g. the experience timeline) keep a clear strip along their left edge.
      document.querySelectorAll<HTMLElement>('[data-dots-rail]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const iMin = Math.ceil((r.left - WIDE_PAD - SPACING / 2) / SPACING);
        const iMax = Math.floor((r.left + WIDE_PAD - SPACING / 2) / SPACING);
        const kMin = Math.ceil((r.top - WIDE_PAD + scrollY) / SPACING);
        const kMax = Math.floor((r.bottom + WIDE_PAD + scrollY) / SPACING);
        for (let k = kMin; k <= kMax; k++) {
          for (let i = iMin; i <= iMax; i++) next.add(k * ROW_KEY + i);
        }
      });
      blocked = next;
      headerRects = header;
      requestDraw();
    };

    // Layout settles after fonts load and after reveal animations finish, so measure a few times.
    const scheduleCollect = () => {
      collectTimers.forEach(window.clearTimeout);
      collectTimers = [120, 650].map((ms) => window.setTimeout(collectText, ms));
    };

    const readColors = () => {
      const styles = getComputedStyle(root);
      base = readRgb(styles, '--dot');
      hot = readRgb(styles, '--soft');
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      requestDraw();
    };

    const draw = () => {
      raf = 0;
      ctx.clearRect(0, 0, width, height);

      const offsetY = -(window.scrollY % SPACING);
      const reach = pressed ? REACH * 1.3 : REACH;
      const power = smooth.strength * (pressed ? 1.35 : 1);
      const active = !reduceMotion && power > 0.01;

      // Idle dots share one path; dots under the cursor are drawn individually.
      ctx.fillStyle = `rgb(${base[0]} ${base[1]} ${base[2]})`;
      ctx.beginPath();
      const near: Array<[number, number, number]> = [];

      const firstRow = Math.floor(window.scrollY / SPACING);
      let row = firstRow;
      for (let y = offsetY; y < height + SPACING; y += SPACING, row++) {
        let col = 0;
        for (let x = SPACING / 2; x < width + SPACING; x += SPACING, col++) {
          if (blocked.has(row * ROW_KEY + col)) continue;
          if (y < 90 && headerRects.some(([l, t, r, b]) => x >= l && x <= r && y >= t && y <= b)) continue;
          if (active) {
            const dx = x - smooth.x;
            const dy = y - smooth.y;
            const dist = Math.hypot(dx, dy);
            if (dist < reach) {
              const f = (1 - dist / reach) ** 2 * power;
              const push = (PUSH * f) / (dist || 1);
              near.push([x + dx * push, y + dy * push, f]);
              continue;
            }
          }
          ctx.moveTo(x + BASE_RADIUS, y);
          ctx.arc(x, y, BASE_RADIUS, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      for (const [x, y, f] of near) {
        const t = Math.min(f, 1);
        const r = Math.round(base[0] + (hot[0] - base[0]) * t);
        const g = Math.round(base[1] + (hot[1] - base[1]) * t);
        const b = Math.round(base[2] + (hot[2] - base[2]) * t);
        ctx.fillStyle = `rgb(${r} ${g} ${b})`;
        ctx.beginPath();
        ctx.arc(x, y, BASE_RADIUS + GROW * f, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ease toward the pointer; keep animating until everything has settled.
      const k = 0.16;
      smooth.x += (target.x - smooth.x) * k;
      smooth.y += (target.y - smooth.y) * k;
      smooth.strength += (target.strength - smooth.strength) * 0.12;
      const settled =
        Math.abs(target.x - smooth.x) < 0.3 &&
        Math.abs(target.y - smooth.y) < 0.3 &&
        Math.abs(target.strength - smooth.strength) < 0.005;
      if (!settled) requestDraw();
    };

    function requestDraw() {
      if (!raf) raf = requestAnimationFrame(draw);
    }

    const onMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      // Touch only reacts while a finger is dragging; a mouse reacts on hover.
      target.x = e.clientX;
      target.y = e.clientY;
      target.strength = 1;
      if (smooth.strength < 0.01) {
        smooth.x = e.clientX;
        smooth.y = e.clientY;
      }
      requestDraw();
    };
    const onLeave = () => {
      pressed = false;
      target.strength = 0;
      requestDraw();
    };
    const onDown = (e: PointerEvent) => {
      pressed = true;
      onMove(e);
    };
    const onUp = (e: PointerEvent) => {
      pressed = false;
      if (e.pointerType === 'touch') target.strength = 0;
      requestDraw();
    };

    readColors();
    resize();
    collectText();
    scheduleCollect();
    document.fonts?.ready.then(scheduleCollect);

    const themeObserver = new MutationObserver(() => {
      readColors();
      requestDraw();
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] });

    const contentObserver = new MutationObserver(scheduleCollect);
    contentObserver.observe(document.body, { childList: true, subtree: true, characterData: true });

    const onResize = () => {
      resize();
      scheduleCollect();
    };
    const onScroll = () => {
      requestDraw();
      scheduleCollect();
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('load', scheduleCollect);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onLeave, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      contentObserver.disconnect();
      collectTimers.forEach(window.clearTimeout);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', scheduleCollect);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
