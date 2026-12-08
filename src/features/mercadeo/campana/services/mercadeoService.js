const CAMPANAS_KEY = 'sazon.mercadeo.campanas'
const PARTICIPACIONES_KEY = 'sazon.mercadeo.participaciones'
const LATENCIA_SIMULADA_MS = 400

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

function leerParticipaciones() {
  const guardadas = localStorage.getItem(PARTICIPACIONES_KEY)
  return guardadas ? JSON.parse(guardadas) : []
}

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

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

  async listarParticipaciones() {
    try {
      return leerParticipaciones()
    } catch (error) {
      console.error('Error consultando participaciones', error)
      throw error
    }
  },

  async participarCampana(idCampana) {
    try {
      if (idCampana === undefined || idCampana === null) {
        throw new Error('idCampana es obligatorio para participar')
      }

      await esperar(LATENCIA_SIMULADA_MS)

      const participaciones = leerParticipaciones()
      if (!participaciones.includes(idCampana)) {
        localStorage.setItem(
          PARTICIPACIONES_KEY,
          JSON.stringify([...participaciones, idCampana]),
        )
      }

      return { idCampana, participando: true }
    } catch (error) {
      console.error('Error registrando participación', error)
      throw error
    }
  },
}