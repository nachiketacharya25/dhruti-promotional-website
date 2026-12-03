import type { CSSProperties } from 'react';

/**
 * Splits text into words, each inside its own mask, so it can rise into place
 * word by word.
 *
 *   scroll  driven by the heading's progress through the viewport
 *   enter   plays once, on a timer, whenever the element is shown — used for
 *           copy that swaps in when a stage changes
 *
 * The text stays ordinary, selectable, screen-readable prose; without the
 * animation the words are simply in place.
 */
export function Words({ text, mode = 'scroll' }: { text: string; mode?: 'scroll' | 'enter' }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="word">
            <span className={mode === 'enter' ? 'word-enter' : 'word-inner'} style={{ '--i': i } as CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}
