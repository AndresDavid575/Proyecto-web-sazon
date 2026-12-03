import { useEffect, useState } from 'react'
import { mercadeoService } from '../../services/mercadeoService'
import styles from './CuponActivoCard.module.css'

export default function CuponActivoCard() {
  const [cupon, setCupon] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarCuponActivo() {
      try {
        const data = await mercadeoService.obtenerCuponActivo()
        if (activo) setCupon(data)
      } catch (err) {
        if (activo) setError(err?.message || 'No se pudo cargar el cupón activo.')
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarCuponActivo()
    return () => {
      activo = false
    }
  }, [])

  if (cargando) {
    return (
      <article className="mercadeo-cupon-card" aria-busy="true">
        <p className={styles.meta}>Cargando cupón aplicado…</p>
      </article>
    )
  }

  if (error) {
    return (
      <article className="mercadeo-cupon-card mercadeo-cupon-invalido" role="alert">
        <p className={styles.errorTexto}>{error}</p>
      </article>
    )
  }

  if (!cupon) {
    return (
      <article className="mercadeo-cupon-card">
        <p className={styles.meta}>No hay un cupón aplicado actualmente.</p>
      </article>
    )
  }

  const esValido = Boolean(cupon.vigente)
  const etiquetaEstado = cupon.estado || (esValido ? 'Válido' : 'Expirado')

  return (
    <article className={`mercadeo-cupon-card ${esValido ? 'mercadeo-cupon-valido' : 'mercadeo-cupon-invalido'}`}>
      <div className={styles.header}>
        <span className={styles.etiqueta}>Cupón aplicado:</span>
        <strong className={styles.codigo}>{cupon.codigoCupon}</strong>
        <span className={styles.badge}>{etiquetaEstado}</span>
      </div>
      <p className={styles.descripcion}>{cupon.descripcion}</p>
    </article>
  )
}
