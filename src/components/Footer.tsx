import Link from 'next/link';
import styles from './Footer.module.css';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/propiedades', label: 'Propiedades' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

const legalLinks = [
  { href: '#', label: 'Política de privacidad' },
  { href: '#', label: 'Términos y condiciones' },
  { href: '#', label: 'Cookies' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoMark}>E</span>
            <span className={styles.logoText}>STANCIA</span>
          </Link>
          <p className={styles.tagline}>
            Propiedades de lujo en Buenos Aires.<br />
            Desde 2001, asesorando con excelencia.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.social} aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" className={styles.social} aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="#" className={styles.social} aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Navegación</h4>
          <ul className={styles.list}>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={styles.link}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Tipos de propiedad</h4>
          <ul className={styles.list}>
            {['Casas', 'Departamentos', 'Penthouses', 'Lofts', 'Chalets'].map((t) => (
              <li key={t}>
                <Link href="/propiedades" className={styles.link}>{t}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contacto</h4>
          <ul className={styles.contactList}>
            <li>
              <span className={styles.contactLabel}>Dirección</span>
              <span className={styles.contactVal}>Av. Alvear 1891, Recoleta</span>
            </li>
            <li>
              <span className={styles.contactLabel}>Teléfono</span>
              <a href="tel:+541148000000" className={styles.contactVal}>+54 11 4800-0000</a>
            </li>
            <li>
              <span className={styles.contactLabel}>Email</span>
              <a href="mailto:info@estanciapropiedades.com" className={styles.contactVal}>
                info@estanciapropiedades.com
              </a>
            </li>
            <li>
              <span className={styles.contactLabel}>Horario</span>
              <span className={styles.contactVal}>Lun – Vie, 9:00 a 18:30</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.bottom}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Estancia Propiedades. Todos los derechos reservados.
        </p>
        <ul className={styles.legal}>
          {legalLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className={styles.legalLink}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
