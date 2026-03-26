import styles from './ServicesSection.module.css';

const servicios = [
  {
    num: '01',
    titulo: 'Compra & Venta',
    desc: 'Gestionamos todo el proceso de compra o venta con asesoramiento personalizado, valuaciones precisas y acompañamiento legal integral.',
    icon: '◈',
  },
  {
    num: '02',
    titulo: 'Alquileres Premium',
    desc: 'Administramos tu propiedad con la discreción que merece, seleccionando inquilinos de perfil acorde al nivel del inmueble.',
    icon: '◇',
  },
  {
    num: '03',
    titulo: 'Inversión Inmobiliaria',
    desc: 'Identificamos oportunidades de alto retorno en el mercado porteño y del Gran Buenos Aires para maximizar tu patrimonio.',
    icon: '◉',
  },
  {
    num: '04',
    titulo: 'Tasaciones',
    desc: 'Valuaciones certificadas sustentadas en análisis de mercado actualizados, comparables reales y criterio experto.',
    icon: '◎',
  },
];

export default function ServicesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.eyebrow}>Lo que hacemos</span>
          <h2 className={styles.title}>
            Servicios<br />
            <em>a medida</em>
          </h2>
          <p className={styles.desc}>
            Cada cliente es único. Adaptamos nuestro enfoque a tus objetivos,
            tu presupuesto y el estilo de vida que buscás.
          </p>
          <div className={styles.imgFrame}>
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
              alt="Asesor Estancia"
            />
            <div className={styles.imgCaption}>
              <span>"La propiedad correcta cambia todo."</span>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          {servicios.map((s) => (
            <div key={s.num} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.icon}>{s.icon}</span>
                <span className={styles.num}>{s.num}</span>
              </div>
              <h3 className={styles.cardTitle}>{s.titulo}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
