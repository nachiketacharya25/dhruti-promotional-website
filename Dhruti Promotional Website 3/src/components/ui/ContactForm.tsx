'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/config/site';
import { finalCta } from '@/config/content';
import { useBuildSelection } from '@/lib/buildStore';
import { Button } from '@/components/ui/Button';
import styles from './ContactForm.module.css';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const ENDPOINT = 'https://api.web3forms.com/submit';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [brief, setBrief] = useState('');
  const selection = useBuildSelection();
  // Once the visitor types their own brief we stop overwriting it.
  const edited = useRef(false);

  useEffect(() => {
    if (edited.current || selection.length === 0) return;
    setBrief(
      `Modules I'm interested in:\n${selection.map((s) => `• ${s}`).join('\n')}\n\n`,
    );
  }, [selection]);

  const configured = site.formKey.length > 0;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!configured) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: a bot fills every field it finds, a human never sees this one.
    if (data.get('company_website')) return;

    data.append('access_key', site.formKey);
    data.append('subject', `New enquiry — ${site.name}`);
    data.append('from_name', site.name);

    setStatus('submitting');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: data,
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus('success');
      form.reset();
      setBrief('');
      edited.current = false;
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className={styles.result} role="status">
        <span className={styles.resultMark} aria-hidden="true" />
        <p className={styles.resultText}>{finalCta.form.success}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>Name</span>
          <input className={styles.input} type="text" name="name" required autoComplete="name" />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input className={styles.input} type="email" name="email" required autoComplete="email" />
        </label>
      </div>

      <div className={styles.column}>
        <label className={styles.field}>
          <span className={styles.label}>
            Company <span className={styles.optional}>(optional)</span>
          </span>
          <input className={styles.input} type="text" name="company" autoComplete="organization" />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>I&rsquo;m interested in</span>
          <span className={styles.selectWrap}>
            <select className={styles.input} name="interest" defaultValue={finalCta.form.interests[0]}>
              {finalCta.form.interests.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </span>
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>{finalCta.form.briefLabel}</span>
        <textarea
          id="brief"
          className={`${styles.input} ${styles.textarea}`}
          name="brief"
          rows={4}
          required
          value={brief}
          onChange={(e) => {
            edited.current = true;
            setBrief(e.target.value);
          }}
        />
        <span className={styles.hint}>{finalCta.form.briefHint}</span>
      </label>

      {/* Honeypot — visually hidden, never announced, never focusable. */}
      <input
        className={styles.honeypot}
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className={styles.actions}>
        <Button type="submit" disabled={!configured || status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : finalCta.form.submit}
        </Button>

        <p className={styles.status} role="status" aria-live="polite">
          {status === 'error' ? finalCta.form.error : ''}
        </p>
      </div>

      {!configured && (
        <p className={styles.unconfigured}>
          The enquiry form isn&rsquo;t connected yet. Please email{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a> and we&rsquo;ll reply from there.
        </p>
      )}
    </form>
  );
}
