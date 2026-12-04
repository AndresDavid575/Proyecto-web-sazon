import PuntosCard from './features/mercadeo/fidelizacion/components/PuntosCard';
import { FidelizacionProvider, usePuntosUsuario } from './features/mercadeo/fidelizacion/hooks/usePuntosUsuario.jsx';

function ContenidoApp() {
  const { agregarPuntos } = usePuntosUsuario();

  return (
    <div style={{ backgroundColor: '#F4F4E8', minHeight: '100vh', padding: '40px', fontFamily: 'Inter, sans-serif' }}>
      
      <h1 style={{ color: '#113E22', fontSize: '28px', marginBottom: '10px', fontFamily: 'Poppins, sans-serif' }}>Catálogo Nutresa</h1>
      <p style={{ color: '#3F4040', marginBottom: '30px' }}>Explora el portafolio oficial por marca, categoría y disponibilidad.</p>

      <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
        
        <div style={{ flex: '0 0 350px' }}>
          <PuntosCard />
        </div>

        <div style={{ flex: 1, backgroundColor: 'white', padding: '30px', borderRadius: '12px', border: '1px dashed #ccc', minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#3F4040' }}>
          <p>(Aquí iría la lista de productos del catálogo)</p>
          
          <button 
            onClick={() => agregarPuntos(100)}
            style={{ 
              marginTop: '20px', 
              padding: '10px 20px', 
              backgroundColor: '#308E33', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              fontWeight: 'bold' 
            }}
          >
            Simular compra (+100 pts)
          </button>
        </div>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <FidelizacionProvider>
      <ContenidoApp />
    </FidelizacionProvider>
  );
}