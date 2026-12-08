import { FidelizacionProvider, usePuntosUsuario } from '../hooks/usePuntosUsuario.jsx';
import BarraProgreso from './BarraProgreso';

function PuntosCardContenido() {
  const { puntos, nivel, puntosSiguienteNivel } = usePuntosUsuario();

  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      width: '100%',
      maxWidth: '320px',
      fontFamily: 'Inter, sans-serif',
      border: '1px solid #E0E0D5'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <span style={{ color: '#3F4040', fontSize: '14px', fontWeight: '500' }}>Mis puntos</span>
        <span style={{ backgroundColor: '#215E33', color: 'white', padding: '4px 12px', borderRadius: '20px', fontWeight: 'bold', fontSize: '12px' }}>
          Nivel {nivel}
        </span>
      </div>

      <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2A1665', margin: '0 0 16px 0' }}>
        {puntos.toLocaleString('es-ES')}
      </h2>

      <BarraProgreso actual={puntos} meta={puntosSiguienteNivel} />

      <p style={{ fontSize: '12px', color: '#3F4040', marginTop: '8px', margin: 0 }}>
        {puntosSiguienteNivel - puntos} puntos para el siguiente nivel
      </p>
    </div>
  );
}

export default function PuntosCard() {
  return (
    <FidelizacionProvider>
      <PuntosCardContenido />
    </FidelizacionProvider>
  );
}