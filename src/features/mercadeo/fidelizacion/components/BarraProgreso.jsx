import React from 'react';
import styles from './BarraProgreso.module.css';

export const BarraProgreso = ({ puntos, metaNivel, faltantes }) => {
    // Sacamos el porcentaje para pintar la barra (cuidando que no pase del 100%)
    const porcentaje = Math.min((puntos / metaNivel) * 100, 100);

    return (
        <section className={styles['mercadeo-puntos-barra']}>
            <div className={styles['barra-contenedor']}>
                <div
                    className={styles['barra-progreso']}
                    style={{ width: `${porcentaje}%` }}
                ></div>
            </div>
            <p className={styles['texto-progreso']}>
                {faltantes} puntos para el siguiente nivel
            </p>
        </section>
    );
};