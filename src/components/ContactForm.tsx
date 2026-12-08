import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, form } from '../content/site';
import { useI18n } from '../i18n';
import styles from './ContactForm.module.css';

type Fields = { name: string; email: string; whatsapp: string; company: string; message: string };
const EMPTY: Fields = { name: '', email: '', whatsapp: '', company: '', message: '' };
const REQUIRED: (keyof Fields)[] = ['name', 'email', 'message'];

/**
 * No server: pressing Send opens the visitor's email app with the message addressed to Bravic.
 * To receive messages directly instead, post `fields` to a form service (e.g. Formspree) in `onSubmit`.
 */
export function ContactForm() {
  const { t } = useI18n();
  const label = (key: keyof Fields) => t(form[key]);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [opened, setOpened] = useState(false);

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = Object.fromEntries(Object.entries(fields).map(([k, val]) => [k, val.trim()])) as Fields;
    const next: typeof errors = {};
    for (const key of REQUIRED) if (!v[key]) next[key] = t(form.errRequired);
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) next.email = t(form.errEmail);
    setErrors(next);
    const firstError = REQUIRED.find((k) => next[k]);
    if (firstError) {
      document.getElementById(`c-${firstError}`)?.focus();
      return;
    }

    const subject = `${t(form.subject)} ${v.company || v.name}`;
    const body = [
      v.message,
      '',
      '—',
      `${label('name')}: ${v.name}`,
      v.company && `${label('company')}: ${v.company}`,
      `${label('email')}: ${v.email}`,
      v.whatsapp && `${label('whatsapp')}: ${v.whatsapp}`,
    ]
      .filter((line) => line !== '')
      .join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const error = (key: keyof Fields) =>
    errors[key] && (
      <span id={`c-${key}-err`} className={styles.error}>
        {errors[key]}
      </span>
    );

  const input = (key: Exclude<keyof Fields, 'message'>, type: string, autoComplete: string) => (
    <label className={styles.field}>
      <span className={styles.label}>
        {label(key)}
        {!REQUIRED.includes(key) && <em> ({t(form.optional)})</em>}
      </span>
      <input
        id={`c-${key}`}
        type={type}
        value={fields[key]}
        onChange={set(key)}
        autoComplete={autoComplete}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `c-${key}-err` : undefined}
      />
      {error(key)}
    </label>
  );

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.grid}>
        {input('name', 'text', 'name')}
        {input('email', 'email', 'email')}
        {input('whatsapp', 'tel', 'tel')}
        {input('company', 'text', 'organization')}
      </div>
      <label className={styles.field}>
        <span className={styles.label}>{label('message')}</span>
        <textarea
          id="c-message"
          rows={5}
          value={fields.message}
          onChange={set('message')}
          placeholder={t(form.messageHint)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'c-message-err' : undefined}
        />
        {error('message')}
      </label>
      <div className={styles.end}>
        <button type="submit" className={styles.send}>
          {t(form.send)}
        </button>
        <p className={styles.note} role="status">
          {opened ? t(form.opened) : t(form.note)}
        </p>
      </div>
    </form>
  );
}
