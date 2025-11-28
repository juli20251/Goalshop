// src/pages/admin/Login.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import { useAuth } from '@context/AuthContext'
import { useToast } from '@context/ToastContext'
import Input from '@components/common/Input'
import Button from '@components/common/Button'
import Card from '@components/common/Card'

const Login = () => {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()
  const { error: showError } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin')
    }
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      showError('Por favor completa todos los campos')
      return
    }

    try {
      setLoading(true)
      const result = await login(formData.email, formData.password)
      
      if (result.success) {
        navigate('/admin')
      } else {
        showError(result.message || 'Credenciales inválidas')
      }
    } catch (err) {
      showError(err.message || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
            <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">GS</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Panel de Administración
          </h1>
          <p className="text-primary-100">
            Inicia sesión para continuar
          </p>
        </div>

        {/* Form */}
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                icon={<Mail className="h-5 w-5" />}
                placeholder="admin@goalshop.com"
                required
                fullWidth
              />
            </div>

            <div>
              <Input
                label="Contraseña"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                icon={<Lock className="h-5 w-5" />}
                placeholder="••••••••"
                required
                fullWidth
              />
            </div>

            <Button
              type="submit"
              loading={loading}
              fullWidth
              size="lg"
            >
              Iniciar Sesión
            </Button>
          </form>

          {/* Credenciales de prueba */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-600 mb-2">
              <strong>Credenciales de prueba:</strong>
            </p>
            <p className="text-xs text-gray-600">
              Email: <code className="bg-white px-1 py-0.5 rounded">admin@goalshop.com</code>
            </p>
            <p className="text-xs text-gray-600">
              Password: <code className="bg-white px-1 py-0.5 rounded">Admin123!</code>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-primary-100 mt-6">
          © 2024 GoalShop. Todos los derechos reservados.
        </p>
      </div>
    </div>
  )
}

export default Login