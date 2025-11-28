// src/contexts/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react'
import api from '@services/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Verificar autenticación al cargar
  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token')
      
      if (!token) {
        console.log('❌ No hay token guardado')
        setIsAuthenticated(false)
        setUser(null)
        setLoading(false)
        return
      }

      console.log('✅ Token encontrado:', token.substring(0, 20) + '...')

      // Verificar que el token sea válido
      const response = await api.get('/auth/me')
      
      if (response.success) {
        console.log('✅ Usuario autenticado:', response.data.email)
        setUser(response.data)
        setIsAuthenticated(true)
      } else {
        console.log('❌ Token inválido')
        // Token inválido
        logout()
      }
    } catch (error) {
      console.error('❌ Error checking auth:', error)
      logout()
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password, remember = false) => {
    try {
      console.log('🔐 Intentando login...')
      const response = await api.post('/auth/login', { email, password })
      
      console.log('Respuesta del servidor:', response)
      
      if (response.success) {
        const { user, token } = response.data
        
        if (!token) {
          console.error('❌ No se recibió token del servidor')
          return { 
            success: false, 
            message: 'Error: No se generó el token de autenticación' 
          }
        }
        
        console.log('✅ Login exitoso')
        console.log('Token:', token.substring(0, 20) + '...')
        console.log('Usuario:', user.email)
        
        // Guardar token
        if (remember) {
          localStorage.setItem('token', token)
          console.log('💾 Token guardado en localStorage')
        } else {
          sessionStorage.setItem('token', token)
          console.log('💾 Token guardado en sessionStorage')
        }
        
        setUser(user)
        setIsAuthenticated(true)
        
        return { success: true, user }
      }
      
      return { success: false, message: response.message }
    } catch (error) {
      console.error('❌ Login error:', error)
      return { 
        success: false, 
        message: error.message || 'Error al iniciar sesión' 
      }
    }
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Limpiar estado local
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')
      setUser(null)
      setIsAuthenticated(false)
    }
  }

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)
      
      if (response.success) {
        // Después del registro, hacer login automático
        return await login(userData.email, userData.password)
      }
      
      return { success: false, message: response.message }
    } catch (error) {
      console.error('Register error:', error)
      return { 
        success: false, 
        message: error.message || 'Error al registrarse' 
      }
    }
  }

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    register,
    checkAuth
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}