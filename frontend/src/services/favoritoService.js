import api from './api'

const favoritoService = {
  // Obtener todos los favoritos del usuario
  getAll: async () => {
    return await api.get('/favoritos')
  },

  // Agregar a favoritos
  add: async (productoId) => {
    return await api.post('/favoritos', { producto_id: productoId })
  },

  // Eliminar de favoritos
  remove: async (productoId) => {
    return await api.delete(`/favoritos/${productoId}`)
  },

  // Verificar si está en favoritos
  check: async (productoId) => {
    return await api.get(`/favoritos/check/${productoId}`)
  },

  // Toggle (agregar o quitar)
  toggle: async (productoId, isFavorite) => {
    if (isFavorite) {
      return await favoritoService.remove(productoId)
    } else {
      return await favoritoService.add(productoId)
    }
  }
}

export default favoritoService
