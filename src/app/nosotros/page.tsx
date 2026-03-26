import styles from './nosotros.module.css';

const equipo = [
  { nombre: 'Valentina Ríos', cargo: 'Directora Comercial', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80' },
  { nombre: 'Martín Devoto', cargo: 'Asesor Senior', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80' },
  { nombre: 'Carolina Ibáñez', cargo: 'Especialista en Lujo', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80' },
];

export default function NosotrosPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Quiénes somos</span>
          <h1 className={styles.title}>
            Más de dos décadas<br />
            <em>construyendo confianza</em>
          </h1>
          <p className={styles.lead}>
            Estancia nació en 2001 con una misión clara: brindar una experiencia de asesoramiento
            inmobiliario tan refinada como las propiedades que representamos.
          </p>
        </div>
        <div className={styles.heroImg}>
          <img
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
            alt="Oficina Estancia"
          />
        </div>
      </section>

      <section className={styles.valores}>
        <div className={styles.vGrid}>
          {[
            { num: '01', titulo: 'Discreción', desc: 'Cada operación se gestiona con la máxima confidencialidad.' },
            { num: '02', titulo: 'Precisión', desc: 'Valuaciones exactas sustentadas en datos de mercado actualizados.' },
            { num: '03', titulo: 'Excelencia', desc: 'Solo representamos propiedades que cumplen nuestros estándares.' },
          ].map((v) => (
            <div key={v.num} className={styles.vCard}>
              <span className={styles.vNum}>{v.num}</span>
              <h3 className={styles.vTitulo}>{v.titulo}</h3>
              <p className={styles.vDesc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.equipo}>
        <div className={styles.equipoHeader}>
          <span className={styles.eyebrow}>El equipo</span>
          <h2 className={styles.sectionTitle}>Nuestros asesores</h2>
        </div>
        <div className={styles.equipoGrid}>
          {equipo.map((m) => (
            <div key={m.nombre} className={styles.miembro}>
              <div className={styles.miembroImg}>
                <img src={m.img} alt={m.nombre} />
              </div>
              <h3 className={styles.miembroNombre}>{m.nombre}</h3>
              <p className={styles.miembroCargo}>{m.cargo}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
