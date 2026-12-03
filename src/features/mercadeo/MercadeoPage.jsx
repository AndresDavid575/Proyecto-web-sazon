import CuponActivoCard from './components/CuponActivoCard/CuponActivoCard'
import styles from './MercadeoPage.module.css'

function MercadeoPage() {
  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Promociones</p>
        <h1>Mercadeo y Cupones</h1>
        <p>Consulta el cupón aplicado y su estado actual.</p>
      </header>
      <CuponActivoCard />
    </section>
  )
}

export default MercadeoPage
