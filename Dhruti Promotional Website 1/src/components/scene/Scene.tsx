import styles from './Scene.module.css';

type Props = {
  id: string;
  /**
   * Extra screens of scroll to hold this scene on top before the next one
   * covers it. Scenes with something to work through — a five-stage journey, a
   * feature catalogue — need the dwell; a statement scene does not.
   */
  dwell?: number;
  /** The hero lets the field show through instead of covering it. */
  transparent?: boolean;
  children: React.ReactNode;
};

/**
 * One full-viewport scene in the stack.
 *
 * Each scene is `position: sticky; top: 0`, so it holds the viewport while the
 * next scene scrolls up and covers it. The stacking is CSS; SceneStack only
 * adds the depth handoff (the covered scene recedes and its background clears
 * to reveal the field behind it).
 */
export function Scene({ id, dwell = 0, transparent, children }: Props) {
  return (
    <>
      <section
        id={id}
        className={styles.scene}
        data-scene={id}
        data-transparent={transparent || undefined}
      >
        <div className={styles.inner} data-scene-inner="">
          {children}
        </div>
      </section>
      {/* Empty scroll space: the scene above stays pinned across it, which is
          how a scene earns dwell without breaking the sticky stack. */}
      {dwell > 0 && (
        <div
          className={styles.dwell}
          data-dwell-for={id}
          aria-hidden="true"
          style={{ '--dwell': dwell } as React.CSSProperties}
        />
      )}
    </>
  );
}
