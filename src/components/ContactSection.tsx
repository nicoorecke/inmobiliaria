import Link from 'next/link';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <span className={styles.eyebrow}>¿Listo para empezar?</span>
          <h2 className={styles.title}>
            Tu próxima propiedad<br />
            <em>te está esperando</em>
          </h2>
          <p className={styles.desc}>
            Reservá una consulta sin cargo con uno de nuestros asesores
            y comenzá tu búsqueda con respaldo experto.
          </p>
          <div className={styles.actions}>
            <Link href="/contacto" className={styles.btnPrimary}>
              Agendar consulta
            </Link>
            <Link href="/propiedades" className={styles.btnSecondary}>
              Explorar propiedades
            </Link>
          </div>
        </div>

        <div className={styles.imgSide}>
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80"
            alt="Propiedad Estancia"
          />
          <div className={styles.floatingCard}>
            <span className={styles.fcEyebrow}>Disponible hoy</span>
            <p className={styles.fcTitle}>Villa en San Isidro</p>
            <p className={styles.fcPrice}>USD 980.000</p>
          </div>
        </div>
      </div>
    </section>
  );
}
