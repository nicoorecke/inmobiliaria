import styles from './contacto.module.css';

export default function ContactoPage() {
  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        <div className={styles.info}>
          <span className={styles.eyebrow}>Contacto</span>
          <h1 className={styles.title}>
            Hablemos de tu<br />
            <em>próxima propiedad</em>
          </h1>
          <p className={styles.desc}>
            Nuestros asesores están disponibles para acompañarte en cada paso,
            desde la primera consulta hasta la firma.
          </p>

          <div className={styles.datos}>
            <div className={styles.dato}>
              <span className={styles.datoLabel}>Oficina central</span>
              <span className={styles.datoVal}>Av. Alvear 1891, Recoleta, CABA</span>
            </div>
            <div className={styles.dato}>
              <span className={styles.datoLabel}>Teléfono</span>
              <span className={styles.datoVal}>+54 11 4800-0000</span>
            </div>
            <div className={styles.dato}>
              <span className={styles.datoLabel}>Email</span>
              <span className={styles.datoVal}>info@estanciapropiedades.com</span>
            </div>
            <div className={styles.dato}>
              <span className={styles.datoLabel}>Horario</span>
              <span className={styles.datoVal}>Lun – Vie, 9:00 a 18:30</span>
            </div>
          </div>
        </div>

        <div className={styles.formWrap}>
          <form className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.field}>
                <label className={styles.label}>Nombre</label>
                <input type="text" className={styles.input} placeholder="Tu nombre" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Apellido</label>
                <input type="text" className={styles.input} placeholder="Tu apellido" />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input type="email" className={styles.input} placeholder="tu@email.com" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Teléfono</label>
              <input type="tel" className={styles.input} placeholder="+54 11 XXXX XXXX" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Tipo de propiedad de interés</label>
              <select className={styles.input}>
                <option value="">Seleccionar</option>
                <option>Casa</option>
                <option>Departamento</option>
                <option>Penthouse</option>
                <option>Loft</option>
                <option>Chalet</option>
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Mensaje</label>
              <textarea className={styles.textarea} rows={4} placeholder="Contanos qué estás buscando…" />
            </div>
            <button type="submit" className={styles.submit}>
              Enviar consulta
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
