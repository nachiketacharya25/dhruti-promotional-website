'use client';

import { useState } from 'react';
import { features } from '@/config/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { buildStore, useBuildSelection } from '@/lib/buildStore';
import styles from './FeatureLibrary.module.css';

/**
 * The feature catalogue, and the site's primary conversion surface.
 *
 * Presented as a browser rather than a list: the six groups sit in a rail on
 * the left and only the chosen group's modules are shown. That keeps all thirty
 * modules available inside a single scene, and makes the catalogue something
 * you explore instead of something you scroll past.
 *
 * Selections land in buildStore and are carried into the contact form as a
 * starting specification. Every entry is a software module — see the
 * positioning rules in config/content.ts.
 */
export function FeatureLibrary() {
  const [group, setGroup] = useState(0);
  const selected = useBuildSelection();

  const countIn = (items: readonly string[]) =>
    items.filter((i) => selected.includes(i)).length;

  const requestBuild = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      document.getElementById('brief')?.focus({ preventScroll: true });
    }, 900);
  };

  return (
    <>
      <div className="grid-lines" aria-hidden="true" />
      <div className="shell">
        <SectionHeader
          index={features.index}
          eyebrow={features.eyebrow}
          title={features.title}
          lede={features.lede}
        />

        <p className={styles.note}>{features.note}</p>

        <div className={styles.browser}>
          {/* Group rail */}
          <div className={styles.rail} role="tablist" aria-label="Module groups" aria-orientation="vertical">
            {features.groups.map((g, i) => {
              const picked = countIn(g.items);
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  id={`fg-tab-${g.id}`}
                  aria-selected={i === group}
                  aria-controls={`fg-panel-${g.id}`}
                  tabIndex={i === group ? 0 : -1}
                  className={styles.railItem}
                  data-active={i === group || undefined}
                  onClick={() => setGroup(i)}
                  onFocus={() => setGroup(i)}
                >
                  <span className={styles.railNum} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.railLabel}>{g.label}</span>
                  <span className={styles.railCount} aria-hidden="true">
                    {picked > 0 ? picked : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Every group is rendered; the inactive ones are hidden rather than
              unmounted. All thirty modules stay in the HTML for crawlers and
              in-page search, which a mount-on-select tab panel would lose. */}
          <div className={styles.panels}>
            {features.groups.map((g, i) => (
              <div
                key={g.id}
                className={styles.panel}
                id={`fg-panel-${g.id}`}
                role="tabpanel"
                aria-labelledby={`fg-tab-${g.id}`}
                hidden={i !== group}
                tabIndex={0}
              >
                <p className={styles.panelLede}>{g.body}</p>

                <ul className={styles.items}>
                  {g.items.map((item) => {
                    const on = selected.includes(item);
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          className={styles.item}
                          aria-pressed={on}
                          data-on={on || undefined}
                          onClick={() => buildStore.toggle(item)}
                        >
                          <span className={styles.check} aria-hidden="true" />
                          <span className={styles.itemLabel}>{item}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p className={styles.closing}>{features.closing}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Build tray — only in the DOM once something is chosen. */}
        {selected.length > 0 && (
          <div className={styles.tray} role="status" aria-live="polite">
            <div className={styles.trayInfo}>
              <span className={styles.trayCount}>{String(selected.length).padStart(2, '0')}</span>
              <span className={styles.trayLabel}>
                {features.tray.heading} · {selected.length} {features.tray.countLabel}
              </span>
            </div>
            <div className={styles.trayActions}>
              <button type="button" className={styles.trayClear} onClick={() => buildStore.clear()}>
                {features.tray.clear}
              </button>
              <button type="button" className={styles.trayCta} onClick={requestBuild}>
                {features.tray.cta}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
