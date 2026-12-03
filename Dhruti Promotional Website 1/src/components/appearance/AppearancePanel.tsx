'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { FONTS } from '@/design-system/fonts';
import { THEMES } from '@/design-system/themes';
import { PALETTES, PALETTE_BY_ID } from '@/design-system/palettes';
import { PRESETS } from '@/design-system/presets';
import type { Appearance } from '@/design-system/types';
import { useAppearance } from './useAppearance';
import { DEFAULT_APPEARANCE } from '@/design-system/persistence';
import { Swatches } from './Swatches';
import { ThemePreview } from './ThemePreview';
import styles from './AppearancePanel.module.css';

type GroupKey = 'font' | 'theme' | 'palette';

/**
 * A collapsible option group.
 *
 * Defined at module scope, not inside the panel: a component created during
 * render is a fresh type each time, so React would remount the whole group on
 * every state change and the option list would lose focus mid-keyboard-nav.
 */
function Group({
  panelId, groupKey, label, value, open, onToggle, children,
}: {
  panelId: string;
  groupKey: GroupKey;
  label: string;
  value: string;
  open: boolean;
  onToggle: (key: GroupKey) => void;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.group}>
      <button
        type="button"
        className={styles.groupHead}
        aria-expanded={open}
        aria-controls={`${panelId}-${groupKey}`}
        onClick={() => onToggle(groupKey)}
      >
        <span className={styles.groupLabel}>{label}</span>
        <span className={styles.groupValue}>{value}</span>
        <span className={styles.chevron} data-open={open || undefined} aria-hidden="true" />
      </button>
      <div
        id={`${panelId}-${groupKey}`}
        className={styles.options}
        role="listbox"
        aria-label={label}
        hidden={!open}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * The appearance control.
 *
 * Styled entirely from the same tokens as the rest of the site, so the panel
 * restyles itself along with everything else — which is the honest way to
 * demonstrate a design system rather than exempting the control from it.
 *
 * The three groups are collapsible listboxes rather than native selects: ten
 * palettes need swatches, and a native <option> cannot carry them.
 */
export function AppearancePanel() {
  const { appearance, update } = useAppearance();
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<GroupKey | null>('theme');
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Escape closes, and focus returns to the trigger.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // A click outside dismisses it. Pointerdown rather than click so it fires
  // before the scene stack's own scroll handlers.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !triggerRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const current = {
    font: FONTS.find((f) => f.id === appearance.font)?.label ?? '',
    theme: THEMES.find((t) => t.id === appearance.theme)?.label ?? '',
    palette: PALETTE_BY_ID[appearance.palette]?.label ?? '',
  };

  const isDefault =
    appearance.font === DEFAULT_APPEARANCE.font &&
    appearance.theme === DEFAULT_APPEARANCE.theme &&
    appearance.palette === DEFAULT_APPEARANCE.palette;

  const activePreset = PRESETS.find(
    (p) =>
      p.value.font === appearance.font &&
      p.value.theme === appearance.theme &&
      p.value.palette === appearance.palette,
  );

  const toggleGroup = (key: GroupKey) => setGroup((g) => (g === key ? null : key));

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        {/* Half-filled disc: the control changes how things look, so the mark
            shows two states rather than a generic gear. */}
        <svg className={styles.triggerMark} viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M6 1a5 5 0 0 1 0 10Z" fill="currentColor" />
        </svg>
        <span className={styles.triggerLabel}>Appearance</span>
      </button>

      <div
        id={panelId}
        ref={panelRef}
        className={styles.panel}
        data-open={open || undefined}
        aria-label="Appearance"
        inert={!open}
      >
        <header className={styles.head}>
          <h2 className={styles.title}>Appearance</h2>
          <button
            type="button"
            className={styles.close}
            onClick={() => { setOpen(false); triggerRef.current?.focus(); }}
          >
            <span className="sr-only">Close appearance panel</span>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </button>
        </header>

        <div className={styles.presets}>
          <span className={styles.groupLabel}>Presets</span>
          <div className={styles.presetRow}>
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={styles.preset}
                data-active={activePreset?.id === preset.id || undefined}
                aria-pressed={activePreset?.id === preset.id}
                title={preset.note}
                onClick={() => update(preset.value as Partial<Appearance>)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.groups}>
          <Group
            panelId={panelId}
            groupKey="font"
            label="Typography"
            value={current.font}
            open={group === 'font'}
            onToggle={toggleGroup}
          >
            {FONTS.map((font) => (
              <button
                key={font.id}
                type="button"
                role="option"
                aria-selected={appearance.font === font.id}
                className={styles.option}
                data-active={appearance.font === font.id || undefined}
                onClick={() => update({ font: font.id })}
              >
                <span className={styles.optionMain}>
                  <span className={styles.optionName}>{font.label}</span>
                  {/* Set in the face it offers, in real copy rather than a
                      name — the only way to judge a typeface is to read it. */}
                  <span className={styles.fontSample} data-font-preview={font.id}>
                    Custom algorithmic trading infrastructure
                  </span>
                </span>
                <span className={styles.tick} aria-hidden="true" />
              </button>
            ))}
          </Group>

          <Group
            panelId={panelId}
            groupKey="theme"
            label="Theme"
            value={current.theme}
            open={group === 'theme'}
            onToggle={toggleGroup}
          >
            <div className={styles.themeGrid}>
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  role="option"
                  aria-selected={appearance.theme === theme.id}
                  className={styles.themeCard}
                  data-active={appearance.theme === theme.id || undefined}
                  title={theme.note}
                  onClick={() => update({ theme: theme.id })}
                >
                  <ThemePreview theme={theme} palette={PALETTE_BY_ID[appearance.palette]} />
                  <span className={styles.themeName}>{theme.label}</span>
                </button>
              ))}
            </div>
          </Group>

          <Group
            panelId={panelId}
            groupKey="palette"
            label="Colour Palette"
            value={current.palette}
            open={group === 'palette'}
            onToggle={toggleGroup}
          >
            {PALETTES.map((palette) => (
              <button
                key={palette.id}
                type="button"
                role="option"
                aria-selected={appearance.palette === palette.id}
                className={styles.option}
                data-active={appearance.palette === palette.id || undefined}
                onClick={() => update({ palette: palette.id })}
              >
                <span className={styles.optionMain}>
                  <span className={styles.optionName}>{palette.label}</span>
                  <span className={styles.optionNote}>{palette.seeds.join('  ')}</span>
                </span>
                <Swatches palette={palette} />
              </button>
            ))}
          </Group>
        </div>

        <button
          type="button"
          className={styles.reset}
          onClick={() => update(DEFAULT_APPEARANCE)}
          disabled={isDefault}
        >
          Reset appearance
        </button>
      </div>
    </>
  );
}
