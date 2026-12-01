import React from 'react';
import { formatearPuntos } from '../utils/formatters';
import { BarraProgreso } from './BarraProgreso';
import styles from './PuntosCard.module.css';

export const PuntosCard = ({ datos, cargando, error }) => {
  if (cargando) return <div className={styles['mercadeo-puntos-card']}>Cargando...</div>;
  if (error) return <div className={`${styles['mercadeo-puntos-card']} ${styles.error}`}>{error}</div>;
  if (!datos) return null;

  return (
    <article className={styles['mercadeo-puntos-card']}>
      <div className={styles['mercadeo-puntos-header']}>
        <div className={styles['mercadeo-puntos-info']}>
          <h3>Mis puntos</h3>
          <p className={styles['mercadeo-puntos-total']}>{formatearPuntos(datos.puntos)}</p>
        </div>
        
        <div className={styles['mercadeo-puntos-badge']}>
          <span>Nivel {datos.nivel}</span>
        </div>
      </div>

      <BarraProgreso 
        puntos={datos.puntos} 
        metaNivel={datos.metaNivel} 
        faltantes={datos.puntosParaSiguienteNivel} 
      />
    </article>
  );
};