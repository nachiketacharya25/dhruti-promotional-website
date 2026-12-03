'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/lib/motion';

const GLYPHS = 'ABCDEFGHKLMNPRSTUVXYZ/<>_=+-';

/**
 * Text that resolves out of noise, left to right, when `run` turns true.
 * The real text is always in the DOM for assistive tech; the scrambling
 * copy is decoration and hidden from it.
 */
export function Decode({ text, run }: { text: string; run: boolean }) {
  const reduced = useReducedMotion();
  // Null means "resolved": show the real text. Only the timer writes to it.
  const [scrambled, setScrambled] = useState<string | null>(null);

  useEffect(() => {
    if (!run || reduced) return;
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      const resolved = Math.floor(frame / 1.6);
      if (resolved >= text.length) {
        window.clearInterval(timer);
        setScrambled(null);
        return;
      }
      setScrambled(
        text
          .split('')
          .map((c, i) =>
            c === ' ' || i < resolved ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(''),
      );
    }, 34);
    return () => window.clearInterval(timer);
  }, [run, text, reduced]);

  const shown = run && !reduced && scrambled !== null ? scrambled : text;

  return (
    <>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}
