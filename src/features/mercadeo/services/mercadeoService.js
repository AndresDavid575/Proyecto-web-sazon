import axiosClient from '@/core/api/axiosClient'

const CUPONES_MOCK = {
  SAZON15: {
    codigoCupon: 'SAZON15',
    descripcion: '15% en productos Noel',
    descuento: 15,
    tipo: 'porcentaje',
    vigente: true,
    estado: 'Válido',
  },
}

let cuponActivoActual = CUPONES_MOCK.SAZON15

export const mercadeoService = {
  async obtenerCuponActivo() {
    try {
      const { data } = await axiosClient.get('/mercadeo/cupones/activo')
      return data
    } catch {
      return cuponActivoActual
    }
  },

  async aplicarCupon(payload) {
    const codigoCupon = String(payload.codigoCupon ?? '').trim().toUpperCase()
    if (!codigoCupon) {
      throw new Error('Ingresa un código de cupón antes de continuar.')
    }

    try {
      const { data } = await axiosClient.post('/mercadeo/cupones/aplicar', {
        ...payload,
        codigoCupon,
      })
      cuponActivoActual = {
        ...data,
        codigoCupon: data.codigoCupon || codigoCupon,
      }
      return cuponActivoActual
    } catch {
      const cupon = CUPONES_MOCK[codigoCupon]
      if (!cupon || !cupon.vigente) {
        throw new Error(`El código "${codigoCupon}" no existe o no está vigente.`)
      }

      cuponActivoActual = cupon
      return cuponActivoActual
    }
  },

  async getCampanas(params = {}) {
    try {
      const response = await axiosClient.get('/mercadeo/campanas', { params })
      return response.data
    } catch (error) {
      console.error('Error consultando campañas', error)
      throw error
    }
  },
}
