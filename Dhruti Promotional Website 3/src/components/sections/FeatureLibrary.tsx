'use client';

import { features } from '@/config/content';
import { buildStore, useBuildSelection } from '@/lib/buildStore';
import { useScrollStages } from '@/lib/useScrollStages';
import { launchPulse } from '@/lib/launchPulse';
import { Button } from '@/components/ui/Button';
import { Spine } from '@/components/ui/Spine';
import { Words } from '@/components/ui/Words';
import layout from './VoidSection.module.css';
import styles from './FeatureLibrary.module.css';

/**
 * The feature catalogue, and the site's primary conversion surface.
 *
 * Scroll walks through the six module groups (the section pins, as the other
 * staged sections do); within a group the modules are chips to pick. The
 * object beside them is six cubes, and every pick grows its group's cube — a
 * shell, then a core, then a halo — so the shape in the middle of the page is
 * a picture of the system the visitor is specifying. Each pick also sends a
 * spark from the chip into it.
 *
 * Selections land in buildStore and are carried into the contact form as a
 * starting specification. Every entry is a software module — see the
 * positioning rules in config/content.ts.
 */
export function FeatureLibrary() {
  const selected = useBuildSelection();
  const groups = features.groups;
  const { ref, active, pinned, touched, select, style } = useScrollStages('features', groups.length);

  const countIn = (items: readonly string[]) => items.filter((i) => selected.includes(i)).length;

  const toggle = (item: string, el: HTMLElement) => {
    if (!selected.includes(item)) launchPulse(el);
    buildStore.toggle(item);
  };

  const requestBuild = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      document.getElementById('brief')?.focus({ preventScroll: true });
    }, 900);
  };

  // Build tray — only in the DOM once something is chosen.
  const tray =
    selected.length > 0 ? (
      <div className={styles.tray} role="status" aria-live="polite">
        <p className={styles.trayInfo}>
          {features.tray.heading} · {selected.length} {features.tray.countLabel}
        </p>
        <button type="button" className={styles.trayClear} onClick={() => buildStore.clear()}>
          {features.tray.clear}
        </button>
        <Button onClick={requestBuild}>{features.tray.cta}</Button>
      </div>
    ) : null;

  return (
    <section
      id="features"
      ref={ref}
      className={pinned ? layout.pin : layout.section}
      style={style}
      aria-labelledby="features-title"
    >
      <div className={layout.viewport}>
        <div className={`shell ${layout.grid}`}>
          <div className={`${layout.left} reveal`}>
            <p className="t-label">{features.eyebrow}</p>
            <h2 id="features-title" className="t-heading">
              {features.title}
            </h2>
            <p className={`t-prose ${layout.lede}`}>{features.lede}</p>
            {/* Carries the positioning. Directly under the lede — do not soften. */}
            <p className={`t-prose ${layout.note}`}>{features.note}</p>

            <Spine
              label="Module groups"
              active={active}
              onSelect={select}
              hint={pinned && active === 0 && !touched}
              items={groups.map((g) => {
                const picked = countIn(g.items);
                return {
                  id: g.id,
                  label: g.label,
                  tag: picked > 0 ? (
                    <span className={styles.count} aria-label={`${picked} selected`}>
                      {picked}
                    </span>
                  ) : undefined,
                };
              })}
            />
          </div>

          <div className={layout.slot} aria-hidden="true" />

          <div className={`${layout.right} reveal`}>
            {/* Every group is rendered; the inactive ones are hidden rather than
                unmounted. All thirty modules stay in the HTML for crawlers and
                in-page search, which a mount-on-select panel would lose. Each
                panel replays its entrance when it is shown. */}
            {groups.map((g, i) => (
              <div
                key={g.id}
                className={styles.panel}
                role="group"
                aria-label={g.label}
                hidden={i !== active}
              >
                <p className="t-prose">
                  <Words text={g.body} mode="enter" />
                </p>

                <ul className={styles.chips}>
                  {g.items.map((item, k) => {
                    const on = selected.includes(item);
                    return (
                      <li key={item} style={{ '--i': k } as React.CSSProperties}>
                        <button
                          type="button"
                          className={styles.chip}
                          aria-pressed={on}
                          data-on={on || undefined}
                          onClick={(e) => toggle(item, e.currentTarget)}
                        >
                          {item}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p className="t-legal muted">{features.closing}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pinned: the viewport sticks, so the tray rides inside it. */}
        {pinned && tray && <div className={styles.dockPinned}>{tray}</div>}
      </div>

      {/* Unpinned (mobile, reduced motion): sticks to the bottom of the viewport
          while the section is on screen, and scrolls away with it. */}
      {!pinned && tray && <div className={styles.dock}>{tray}</div>}
    </section>
  );
}
