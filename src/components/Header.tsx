import { useEffect, useState } from 'react';
import { media } from '../content/media';
import { ui } from '../content/site';
import { LOCALES, useI18n } from '../i18n';
import styles from './Header.module.css';

/** White bar with the Bravic logo and the language switch. Stays on top and gains a soft shadow once the page moves. */
export function Header() {
  const { t, locale, setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`wrap ${styles.bar}`}>
        <a href="#top" className={styles.home} aria-label={t(ui.home)}>
          <img src={media.logo} alt="Bravic Ltda." className={styles.logo} width={1524} height={163} />
        </a>
        <div className={styles.langs} role="group" aria-label={t(ui.language)}>
          {LOCALES.map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={locale === code}
              className={locale === code ? styles.langOn : undefined}
              onClick={() => setLocale(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
