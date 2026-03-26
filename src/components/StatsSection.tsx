import styles from './StatsSection.module.css';

const stats = [
  { value: '20+', label: 'Años de experiencia' },
  { value: '1.400', label: 'Propiedades vendidas' },
  { value: '98%', label: 'Clientes satisfechos' },
  { value: 'USD 2B+', label: 'En operaciones cerradas' },
];

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {stats.map((s, i) => (
          <div key={i} className={styles.item}>
            <span className={styles.value}>{s.value}</span>
            <span className={styles.label}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
