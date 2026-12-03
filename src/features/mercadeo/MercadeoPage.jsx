import { useState } from 'react'
import CuponActivoCard from './components/CuponActivoCard/CuponActivoCard'
import CuponFormulario from './components/CuponFormulario/CuponFormulario'
import CuponValidador from './components/CuponValidador/CuponValidador'
import styles from './MercadeoPage.module.css'

function MercadeoPage() {
  const [cuponAplicado, setCuponAplicado] = useState(null)
  const [estadoValidacion, setEstadoValidacion] = useState(null)

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Promociones</p>
        <h1>Mercadeo y Cupones</h1>
        <p>Aplica cupones promocionales y consulta su vigencia.</p>
      </header>
      <CuponActivoCard
        cuponExterno={cuponAplicado}
        estadoValidacion={estadoValidacion}
      />
      <CuponFormulario
        onCuponAplicado={(cupon) => {
          setCuponAplicado(cupon)
          setEstadoValidacion(null)
        }}
      />
      <CuponValidador onResultadoValidacion={setEstadoValidacion} />
    </section>
  )
}

export default MercadeoPage
