import styles from './MercadeoPage.module.css';
import PuntosCard from './fidelizacion/components/PuntosCard';

function MercadeoPage() {
  return (
    <section className={styles.module}>
      <h1>Campañas y Puntos</h1>
      <p>Activa promociones, revisa campañas vigentes y administra beneficios por fidelidad.</p>

      <div style={{ marginTop: '24px', marginBottom: '24px' }}>
        <PuntosCard />
      </div>

      <article className={styles.placeholderCard}>
        Placeholder de campañas activas (en construcción).
      </article>
    </section>
  );
}

export default MercadeoPage;