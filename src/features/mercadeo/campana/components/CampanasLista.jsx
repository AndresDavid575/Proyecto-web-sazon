import { useCampanas } from '../hooks/useCampanas'
import CampanaBanner from './CampanaBanner'
import styles from './campanaBanner.module.css'

function CampanasLista() {
  const { campanas, cargando, error } = useCampanas()

  if (cargando) {
    return <p role="status" className={styles.estado}>Cargando campañas...</p>
  }

  if (error) {
    return <p role="alert" className={styles.estado}>{error}</p>
  }

  if (campanas.length === 0) {
    return <p className={styles.estado}>No hay campañas vigentes por ahora.</p>
  }

  return (
    <section aria-label="Campañas de temporada" className={styles.lista}>
      {campanas.map((campana) => (
        <CampanaBanner
          key={campana.id}
          titulo={campana.titulo}
          descripcion={campana.descripcion}
          puntos={campana.puntos}
          vigenciaHasta={campana.vigenciaHasta}
        />
      ))}
    </section>
  )
}

export default CampanasLista