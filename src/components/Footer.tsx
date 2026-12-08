import { CONTACT_EMAIL } from '../content/site';
import { media } from '../content/media';
import styles from './Footer.module.css';

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <img src={media.logo} alt="Bravic Ltda." className={styles.logo} width={1524} height={163} loading="lazy" />
        <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
          {CONTACT_EMAIL}
        </a>
        <p className={styles.rights}>© {YEAR} Bravic Ltda.</p>
      </div>
    </footer>
  );
}
