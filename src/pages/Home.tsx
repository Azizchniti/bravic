import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL, contact, products, productsTitle, sections } from '../content/site';
import { ContactForm } from '../components/ContactForm';
import { useI18n, type L } from '../i18n';
import { media } from '../content/media';
import styles from './Home.module.css';

const IMAGES = [media.connecting, media.opportunities];
const PRODUCT_IMAGES: Record<(typeof products)[number]['id'], string> = { beef: media.beef, coffee: media.coffee };

export default function Home() {
  const [connecting, opportunities] = sections;
  return (
    <>
      <Section index={0} {...connecting} image={IMAGES[0]} />
      <Products />
      <Section index={1} {...opportunities} image={IMAGES[1]} />
      <Contact />
    </>
  );
}

/** True once the element has scrolled into view (stays true). */
function useShown<T extends Element>(initial = false) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(initial);
  useEffect(() => {
    if (shown || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown]);
  return [ref, shown] as const;
}

function Contact() {
  const { t } = useI18n();
  const [ref, shown] = useShown<HTMLElement>();
  return (
    <section ref={ref} id="contact" className={`${styles.contact} ${shown ? styles.shown : ''}`}>
      <div className={`wrap ${styles.contactInner}`}>
        <div className={styles.contactText}>
          <h2 className={styles.productsTitle}>{t(contact.title)}</h2>
          <span className={styles.ruleNavy} aria-hidden />
          <p className={styles.contactLead}>{t(contact.text)}</p>
          <p className={styles.contactEmail}>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <div className={styles.contactForm}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Products() {
  const { t } = useI18n();
  const [ref, shown] = useShown<HTMLElement>();
  return (
    <section ref={ref} id="products" className={`${styles.products} ${shown ? styles.shown : ''}`}>
      <div className="wrap">
        <h2 className={styles.productsTitle}>{t(productsTitle)}</h2>
        <span className={styles.ruleNavy} aria-hidden />
        <ul role="list" className={styles.cards}>
          {products.map((p) => (
            <li key={p.id} className={styles.card}>
              <div className={styles.cardMedia}>
                <img src={PRODUCT_IMAGES[p.id]} alt={t(p.name)} loading="lazy" decoding="async" />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardName}>{t(p.name)}</h3>
                <p className={styles.cardText}>{t(p.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Section({
  id,
  index,
  title,
  paragraphs,
  image,
}: {
  id: string;
  index: number;
  title: L;
  paragraphs: L[];
  image: string;
}) {
  const { t } = useI18n();
  const first = index === 0;
  // the first section is on screen from the start; later ones fade in as they scroll into view
  const [ref, shown] = useShown<HTMLElement>(first);

  const Heading = first ? 'h1' : 'h2';

  return (
    <section
      ref={ref}
      id={id}
      className={`${styles.section} ${first ? styles.first : ''} ${index % 2 ? styles.right : ''} ${shown ? styles.shown : ''}`}
    >
      <div className={styles.media}>
        <img src={image} alt="" loading={first ? 'eager' : 'lazy'} decoding="async" />
      </div>
      <div className={styles.shade} />
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <Heading className={styles.title}>{t(title)}</Heading>
          <span className={styles.rule} aria-hidden />
          {paragraphs.map((p, j) => (
            <p key={j} className={styles.text}>
              {t(p)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
