// src/services/productoService.js
import api from './api'

const productoService = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/productos${queryString ? `?${queryString}` : ''}`)
    return response
  },

  getById: async (id) => {
    console.log('📦 Obteniendo producto ID:', id)
    const response = await api.get(`/productos/${id}`)
    console.log('📦 Producto recibido:', response.data)
    return response
  },

  create: async (productoData) => {
    return await api.post('/productos', productoData)
  },

  update: async (id, productoData) => {
    return await api.put(`/productos/${id}`, productoData)
  },

  delete: async (id) => {
    return await api.delete(`/productos/${id}`)
  }
}

export default productoService