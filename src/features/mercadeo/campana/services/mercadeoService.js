const CAMPANAS_KEY = 'sazon.mercadeo.campanas'

const CAMPANAS_INICIALES = [
  {
    id: 1,
    titulo: 'Semana de la pasta',
    descripcion: 'Cocina 3 recetas con Doria y gana 150 puntos',
    puntos: 150,
    vigenciaHasta: '2026-12-30',
  },
  {
    id: 2,
    titulo: 'Mes del chocolate',
    descripcion: 'Prepara 2 postres con productos Noel y gana 80 puntos',
    puntos: 80,
    vigenciaHasta: '2026-12-15',
  },
  {
    id: 3,
    titulo: 'Navidad en casa',
    descripcion: 'Comparte una receta navideña con la comunidad y gana 50 puntos',
    puntos: 50,
    vigenciaHasta: '2026-12-24',
  },
]

export const mercadeoService = {
  async listarCampanas() {
    try {
      const guardadas = localStorage.getItem(CAMPANAS_KEY)
      if (guardadas) return JSON.parse(guardadas)

      localStorage.setItem(CAMPANAS_KEY, JSON.stringify(CAMPANAS_INICIALES))
      return CAMPANAS_INICIALES
    } catch (error) {
      console.error('Error consultando campañas', error)
      throw error
    }
  },
}