import styles from './propiedades.module.css';

const propiedades = [
  { id: 1, titulo: 'Penthouse Palermo', tipo: 'Penthouse', precio: 'USD 850.000', m2: '280 m²', hab: 4, img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80' },
  { id: 2, titulo: 'Casa en Nordelta', tipo: 'Casa', precio: 'USD 620.000', m2: '350 m²', hab: 5, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80' },
  { id: 3, titulo: 'Departamento Recoleta', tipo: 'Departamento', precio: 'USD 390.000', m2: '145 m²', hab: 3, img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80' },
  { id: 4, titulo: 'Chalet en Tigre', tipo: 'Chalet', precio: 'USD 480.000', m2: '310 m²', hab: 4, img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80' },
  { id: 5, titulo: 'Loft Puerto Madero', tipo: 'Loft', precio: 'USD 520.000', m2: '190 m²', hab: 2, img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80' },
  { id: 6, titulo: 'Villa Pilar', tipo: 'Casa', precio: 'USD 710.000', m2: '420 m²', hab: 6, img: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&q=80' },
];

export default function PropiedadesPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Catálogo</span>
        <h1 className={styles.title}>Nuestras Propiedades</h1>
        <p className={styles.subtitle}>
          Selección exclusiva de inmuebles premium en las mejores ubicaciones.
        </p>
      </div>

      <div className={styles.filters}>
        {['Todas', 'Casas', 'Departamentos', 'Penthouses', 'Lofts'].map((f) => (
          <button key={f} className={styles.filterBtn}>{f}</button>
        ))}
      </div>

      <div className={styles.grid}>
        {propiedades.map((p) => (
          <article key={p.id} className={styles.card}>
            <div className={styles.cardImg}>
              <img src={p.img} alt={p.titulo} />
              <span className={styles.badge}>{p.tipo}</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{p.titulo}</h3>
              <div className={styles.cardMeta}>
                <span>{p.m2}</span>
                <span>·</span>
                <span>{p.hab} hab.</span>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.precio}>{p.precio}</span>
                <button className={styles.verBtn}>Ver más</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
