import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1800&q=80"
          alt="Propiedad de lujo"
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeLine} />
          <span className={styles.badgeText}>Buenos Aires · Argentina</span>
          <span className={styles.badgeLine} />
        </div>

        <h1 className={styles.title}>
          Propiedades que<br />
          <em>definen un estilo</em><br />
          de vida
        </h1>

        <p className={styles.subtitle}>
          Más de 20 años asesorando a quienes buscan algo más que un inmueble.
        </p>

        <div className={styles.actions}>
          <Link href="/propiedades" className={styles.btnPrimary}>
            Ver propiedades
          </Link>
          <Link href="/contacto" className={styles.btnSecondary}>
            Hablar con un asesor
          </Link>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
