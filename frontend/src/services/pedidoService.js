// src/services/pedidoService.js
import api from './api'

const pedidoService = {
  /**
   * Crear un nuevo pedido
   */
  create: async (pedidoData) => {
    return await api.post('/pedidos', pedidoData)
  },

  /**
   * Obtener todos los pedidos del usuario
   */
  getMisPedidos: async () => {
  return await api.get('/mis-pedidos') 
  },

  /**
   * Obtener un pedido por ID
   */
  getById: async (id) => {
    return await api.get(`/pedidos/${id}`)
  },

  /**
   * Cancelar un pedido
   */
  cancelar: async (id) => {
    return await api.put(`/pedidos/${id}/cancelar`)
  },

  /**
   * Obtener todos los pedidos (Admin)
   */
  getAll: async (filters = {}) => {
    const queryString = new URLSearchParams(filters).toString()
    return await api.get(`/pedidos${queryString ? '?' + queryString : ''}`)
  },

  /**
   * Actualizar estado de un pedido (Admin)
   */
  updateEstado: async (id, estado) => {
    return await api.put(`/pedidos/${id}/estado`, { estado })
  },

  /**
   * Generar mensaje para WhatsApp
   */
  generateWhatsAppMessage: (items, total) => {
    let mensaje = '🛍️ *Nuevo Pedido*\n\n'
    
    items.forEach((item, index) => {
      mensaje += `${index + 1}. ${item.nombre}\n`
      mensaje += `   Talle: ${item.talle}\n`
      mensaje += `   Cantidad: ${item.cantidad}\n\n`
    })
    
    mensaje += `💰 *Total: ${total}*`
    
    return mensaje
  },

  /**
   * Obtener link de WhatsApp
   */
  getWhatsAppLink: (numero, mensaje) => {
    const numeroLimpio = numero.replace(/\D/g, '')
    const mensajeCodificado = encodeURIComponent(mensaje)
    return `https://wa.me/${numeroLimpio}?text=${mensajeCodificado}`
  }
}

export default pedidoService