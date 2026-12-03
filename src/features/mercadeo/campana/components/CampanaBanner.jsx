import { formatearPuntos, formatearVigencia } from '../utils/campanaFormatters'
import styles from './campanaBanner.module.css'

function CampanaBanner({ titulo, descripcion, puntos, vigenciaHasta }) {
  return (
    <article className={`mercadeo-banner-card ${styles.card}`}>
      <div className={styles.contenido}>
        <h2 className={styles.titulo}>{titulo}</h2>
        <p className={styles.descripcion}>
          {descripcion}{' '}
          <span aria-hidden="true">·</span>{' '}
          <time dateTime={vigenciaHasta?.slice(0, 10)}>{formatearVigencia(vigenciaHasta)}</time>
        </p>
      </div>
      <span className={styles.puntos}>+{formatearPuntos(puntos)}</span>
    </article>
  )
}

export default CampanaBanner