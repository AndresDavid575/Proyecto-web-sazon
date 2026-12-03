import { useState } from 'react'
import CuponActivoCard from './components/CuponActivoCard/CuponActivoCard'
import CuponFormulario from './components/CuponFormulario/CuponFormulario'
import styles from './MercadeoPage.module.css'

function MercadeoPage() {
  const [cuponAplicado, setCuponAplicado] = useState(null)

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Promociones</p>
        <h1>Mercadeo y Cupones</h1>
        <p>Consulta el cupón aplicado o ingresa un código promocional.</p>
      </header>
      <CuponActivoCard cuponExterno={cuponAplicado} />
      <CuponFormulario onCuponAplicado={setCuponAplicado} />
    </section>
  )
}

export default MercadeoPage
