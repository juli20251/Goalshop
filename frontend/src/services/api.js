// src/services/api.js
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/goalshop/backend/public/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  withCredentials: true // IMPORTANTE: Permite enviar cookies
})

// Interceptor para agregar el token a cada request
api.interceptors.request.use(
  (config) => {
    // Intenta obtener el token de localStorage o sessionStorage
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para manejar respuestas
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // Si el error es 401, limpiar autenticación
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')
      
      // Si no estamos en la página de login, redirigir
      if (!window.location.pathname.includes('/login')) {
        console.log('Token inválido o expirado')
      }
    }

    // Retornar el error en formato consistente
    const errorResponse = error.response?.data || {
      success: false,
      message: error.message || 'Error en la solicitud',
      status: error.response?.status
    }

    return Promise.reject(errorResponse)
  }
)

export default api