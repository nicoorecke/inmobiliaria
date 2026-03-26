import Link from 'next/link';
import styles from './FeaturedProperties.module.css';

const properties = [
  {
    id: 1,
    titulo: 'Penthouse Palermo Chico',
    tipo: 'Penthouse',
    precio: 'USD 850.000',
    m2: '280 m²',
    hab: 4,
    ubicacion: 'Palermo, CABA',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    featured: true,
  },
  {
    id: 2,
    titulo: 'Residencia en Nordelta',
    tipo: 'Casa',
    precio: 'USD 620.000',
    m2: '350 m²',
    hab: 5,
    ubicacion: 'Nordelta, Tigre',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    featured: false,
  },
  {
    id: 3,
    titulo: 'Piso en Recoleta',
    tipo: 'Departamento',
    precio: 'USD 390.000',
    m2: '145 m²',
    hab: 3,
    ubicacion: 'Recoleta, CABA',
    img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    featured: false,
  },
];

export default function FeaturedProperties() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.eyebrow}>Selección exclusiva</span>
          <h2 className={styles.title}>
            Propiedades<br />
            <em>destacadas</em>
          </h2>
        </div>
        <Link href="/propiedades" className={styles.verTodas}>
          Ver catálogo completo →
        </Link>
      </div>

      <div className={styles.grid}>
        {/* Card grande */}
        <article className={styles.cardLarge}>
          <div className={styles.imgWrap}>
            <img src={properties[0].img} alt={properties[0].titulo} />
            <span className={styles.badge}>{properties[0].tipo}</span>
          </div>
          <div className={styles.cardBody}>
            <div>
              <p className={styles.ubicacion}>{properties[0].ubicacion}</p>
              <h3 className={styles.cardTitle}>{properties[0].titulo}</h3>
              <div className={styles.meta}>
                <span>{properties[0].m2}</span>
                <span className={styles.dot}>·</span>
                <span>{properties[0].hab} habitaciones</span>
              </div>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.precio}>{properties[0].precio}</span>
              <Link href="/propiedades" className={styles.verBtn}>Ver detalle</Link>
            </div>
          </div>
        </article>

        {/* Cards pequeñas */}
        <div className={styles.col}>
          {properties.slice(1).map((p) => (
            <article key={p.id} className={styles.cardSmall}>
              <div className={styles.smallImg}>
                <img src={p.img} alt={p.titulo} />
                <span className={styles.badge}>{p.tipo}</span>
              </div>
              <div className={styles.cardBodySmall}>
                <div>
                  <p className={styles.ubicacion}>{p.ubicacion}</p>
                  <h3 className={styles.cardTitleSmall}>{p.titulo}</h3>
                  <div className={styles.meta}>
                    <span>{p.m2}</span>
                    <span className={styles.dot}>·</span>
                    <span>{p.hab} hab.</span>
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <span className={styles.precio}>{p.precio}</span>
                  <Link href="/propiedades" className={styles.verBtn}>Ver detalle</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
