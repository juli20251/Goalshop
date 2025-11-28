// src/pages/Checkout.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, MessageCircle, Building2, Upload, X } from 'lucide-react'
import { useCarrito } from '@context/CarritoContext'
import { useToast } from '@context/ToastContext'
import pedidoService from '@services/pedidoService'
import Input from '@components/common/Input'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import { formatPrice } from '@utils/formatters'
import { WHATSAPP_NUMBER } from '@utils/constants'
import { useAuth } from '@context/AuthContext'

const Checkout = () => {
  const navigate = useNavigate()
  const { items, getTotal, clearCart } = useCarrito()
  const { success, error: showError } = useToast()
  const [loading, setLoading] = useState(false)
  const [metodo, setMetodo] = useState('transferencia')
  const [comprobante, setComprobante] = useState(null)
  const [comprobantePreview, setComprobantePreview] = useState(null)

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    provincia: '',
    codigo_postal: '',
    notas: ''
  })

  const [errors, setErrors] = useState({})

  const subtotal = getTotal()
  const envio = 5000 // Siempre $5000 de envío
  const totalConEnvio = subtotal + envio

  const { user } = useAuth()

  const DATOS_CUENTA = {
    banco: 'Banco Nación',
    titular: 'Tienda Camisetas',
    cbu: '0110599520000012345678',
    alias: 'TIENDA.CAMISETAS.MP'
  }

  useEffect(() => {
    if (items.length === 0) {
      navigate('/carrito')
      return
    }
    if (!user) {
      showError('Iniciá sesión para continuar con la compra')
      navigate('/login')
    }
  }, [items, navigate, user, showError])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleComprobanteChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
      if (!validTypes.includes(file.type)) {
        showError('Solo se permiten archivos JPG, PNG o PDF')
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        showError('El archivo no puede superar los 5MB')
        return
      }

      setComprobante(file)

      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setComprobantePreview(reader.result)
        }
        reader.readAsDataURL(file)
      } else {
        setComprobantePreview(null)
      }

      if (errors.comprobante) {
        setErrors(prev => ({ ...prev, comprobante: '' }))
      }
    }
  }

  const removeComprobante = () => {
    setComprobante(null)
    setComprobantePreview(null)
    const fileInput = document.getElementById('comprobante-input')
    if (fileInput) fileInput.value = ''
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido'
    if (!formData.email.trim()) newErrors.email = 'El email es requerido'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'El email no es válido'
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido'

    if (metodo === 'transferencia') {
      if (!comprobante) {
        newErrors.comprobante = 'Debes subir el comprobante de transferencia'
      }
      if (!formData.direccion.trim()) newErrors.direccion = 'La dirección es requerida'
      if (!formData.ciudad.trim()) newErrors.ciudad = 'La ciudad es requerida'
      if (!formData.provincia.trim()) newErrors.provincia = 'La provincia es requerida'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!user) {
      showError('Debes iniciar sesión para realizar la compra')
      navigate('/login')
      return
    }

    if (!validateForm()) {
      showError('Por favor completa todos los campos requeridos')
      return
    }

    if (metodo === 'whatsapp') {
      handleWhatsAppCheckout()
      return
    }

    if (metodo === 'transferencia') {
      handleTransferenciaCheckout()
      return
    }
  }

  const handleTransferenciaCheckout = async () => {
    try {
      setLoading(true)

      // ✅ CREAR PEDIDO PRIMERO (SIN COMPROBANTE)
      const pedidoData = {
        nombre: formData.nombre,
        email: formData.email,
        telefono: formData.telefono,
        direccion: formData.direccion,
        ciudad: formData.ciudad,
        provincia: formData.provincia,
        codigo_postal: formData.codigo_postal,
        notas: formData.notas,
        total: subtotal,
        costo_envio: envio,
        metodo_pago: 'transferencia', // ✅ AHORA SÍ SE ENVÍA CORRECTAMENTE
        items: items.map(item => ({
          producto_id: item.producto.id,
          nombre: `${item.producto.equipo} - ${item.producto.tipo || ''}`,
          talle: item.talle,
          cantidad: item.cantidad,
          precio_unitario: item.producto.precio
        }))
      }

      console.log('🚀 Datos a enviar:', pedidoData)

      const response = await pedidoService.create(pedidoData)

      if (response.success) {
        success('Pedido creado exitosamente. Te contactaremos pronto para confirmar tu pago.')
        clearCart()

        setTimeout(() => {
          navigate('/pedidos')
        }, 2000)
      } else {
        throw new Error(response.message || 'Error al crear el pedido')
      }

    } catch (err) {
      console.error('Error al procesar transferencia:', err)
      showError(err.message || 'Error al procesar el pedido')
    } finally {
      setLoading(false)
    }
  }

  const handleWhatsAppCheckout = () => {
    const mensaje = pedidoService.generateWhatsAppMessage(
      items.map(item => ({
        nombre: `${item.producto.equipo} - ${item.producto.tipo || ''}`,
        talle: item.talle,
        cantidad: item.cantidad
      })),
      formatPrice(totalConEnvio)
    )

    const whatsappUrl = pedidoService.getWhatsAppLink(WHATSAPP_NUMBER, mensaje)

    success('Redirigiendo a WhatsApp...')
    setTimeout(() => {
      window.open(whatsappUrl, '_blank')
      clearCart()
      navigate('/')
    }, 1000)
  }

  if (items.length === 0) return null

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">
          Finalizar Compra
        </h1>
        <p className="text-gray-600 text-center flex items-center justify-center gap-2 mb-8">
          <Lock className="h-4 w-4" /> Compra 100% segura y encriptada
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulario */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Método de pago */}
              <Card>
                <h2 className="text-xl font-semibold mb-4">Método de Pago</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setMetodo('transferencia')}
                    className={`p-4 rounded-lg border-2 transition-all ${metodo === 'transferencia'
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                      }`}
                  >
                    <Building2 className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                    <p className="font-semibold">Transferencia</p>
                    <p className="text-xs text-gray-600 mt-1">Con comprobante</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMetodo('whatsapp')}
                    className={`p-4 rounded-lg border-2 transition-all ${metodo === 'whatsapp'
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                      }`}
                  >
                    <MessageCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-xs text-gray-600 mt-1">Coordinar pago directo</p>
                  </button>
                </div>

                {metodo === 'transferencia' && (
                  <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <h3 className="font-semibold text-purple-900 mb-3">Datos para la transferencia:</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Banco:</span>
                        <span className="font-medium">{DATOS_CUENTA.banco}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Titular:</span>
                        <span className="font-medium">{DATOS_CUENTA.titular}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">CBU:</span>
                        <span className="font-mono font-medium">{DATOS_CUENTA.cbu}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Alias:</span>
                        <span className="font-medium">{DATOS_CUENTA.alias}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-purple-200">
                        <span className="text-gray-700 font-semibold">Monto a transferir:</span>
                        <span className="font-bold text-purple-900 text-lg">{formatPrice(totalConEnvio)}</span>
                      </div>
                    </div>
                    <p className="text-xs text-purple-700 mt-3">
                      ⚠️ Debes subir el comprobante de transferencia para confirmar tu pedido
                    </p>
                  </div>
                )}
              </Card>

              {/* Datos de contacto */}
              <Card>
                <h2 className="text-xl font-semibold mb-4">Datos de Contacto</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Nombre Completo" name="nombre" value={formData.nombre} onChange={handleChange} error={errors.nombre} required fullWidth />
                  <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required fullWidth />
                  <Input label="Teléfono" name="telefono" type="tel" value={formData.telefono} onChange={handleChange} error={errors.telefono} required fullWidth />
                </div>
              </Card>

              {metodo === 'transferencia' && (
                <>
                  <Card>
                    <h2 className="text-xl font-semibold mb-4">Dirección de Envío</h2>
                    <div className="space-y-4">
                      <Input label="Dirección" name="direccion" value={formData.direccion} onChange={handleChange} error={errors.direccion} required fullWidth />
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input label="Ciudad" name="ciudad" value={formData.ciudad} onChange={handleChange} error={errors.ciudad} required fullWidth />
                        <Input label="Provincia" name="provincia" value={formData.provincia} onChange={handleChange} error={errors.provincia} required fullWidth />
                        <Input label="Código Postal" name="codigo_postal" value={formData.codigo_postal} onChange={handleChange} fullWidth />
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <h2 className="text-xl font-semibold mb-4">Comprobante de Transferencia *</h2>
                    <div className="space-y-4">
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <input
                          type="file"
                          id="comprobante-input"
                          accept="image/*,.pdf"
                          onChange={handleComprobanteChange}
                          className="hidden"
                        />

                        {!comprobante ? (
                          <label htmlFor="comprobante-input" className="cursor-pointer">
                            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                            <p className="text-sm text-gray-600 mb-1">
                              Hacé clic para subir el comprobante
                            </p>
                            <p className="text-xs text-gray-500">
                              JPG, PNG o PDF (máx. 5MB)
                            </p>
                          </label>
                        ) : (
                          <div className="space-y-3">
                            {comprobantePreview && (
                              <img
                                src={comprobantePreview}
                                alt="Preview"
                                className="max-h-40 mx-auto rounded"
                              />
                            )}
                            <div className="flex items-center justify-center gap-2">
                              <p className="text-sm font-medium text-gray-700">
                                {comprobante.name}
                              </p>
                              <button
                                type="button"
                                onClick={removeComprobante}
                                className="text-red-600 hover:text-red-700"
                              >
                                <X className="h-5 w-5" />
                              </button>
                            </div>
                            <p className="text-xs text-green-600">
                              ✓ Archivo cargado correctamente
                            </p>
                          </div>
                        )}
                      </div>

                      {errors.comprobante && (
                        <p className="text-sm text-red-600 mt-1">{errors.comprobante}</p>
                      )}
                    </div>
                  </Card>
                </>
              )}

              <Card>
                <h2 className="text-xl font-semibold mb-4">Notas del Pedido (Opcional)</h2>
                <textarea
                  name="notas"
                  value={formData.notas}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Ej: Entregar en horario de tarde"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </Card>
            </form>
          </div>

          {/* Resumen */}
          <div>
            <Card className="sticky top-24">
              <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item, index) => {
                  const getImageUrl = () => {
                    if (item.producto.imagen_principal) {
                      if (item.producto.imagen_principal.startsWith('http')) {
                        return item.producto.imagen_principal
                      }
                      return `http://localhost/goalshop/backend/public/${item.producto.imagen_principal}`
                    }
                    return '/images/placeholder.jpg'
                  }

                  return (
                    <div key={`${item.producto.id}-${item.talle}-${index}`} className="flex gap-3 text-sm">
                      <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded overflow-hidden">
                        <img
                          src={getImageUrl()}
                          alt={item.producto.equipo}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src = '/images/placeholder.jpg'
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{item.producto.equipo}</p>
                        <p className="text-gray-600 text-xs">{item.producto.tipo || item.producto.categoria || 'Camiseta'}</p>
                        <p className="text-gray-600 text-xs">Talle {item.talle} × {item.cantidad}</p>
                      </div>
                      <p className="font-semibold text-gray-900 text-right">{formatPrice(item.producto.precio * item.cantidad)}</p>
                    </div>
                  )
                })}
              </div>

              <div className="space-y-2 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Envío</span>
                  <span className={`font-medium ${envio === 0 ? 'text-green-600' : ''}`}>{envio === 0 ? 'Gratis' : formatPrice(envio)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary-600">{formatPrice(totalConEnvio)}</span>
                </div>
              </div>

              <Button onClick={handleSubmit} loading={loading} fullWidth size="lg" className="mt-6">
                {metodo === 'whatsapp' ? 'Continuar en WhatsApp' : 'Confirmar Pedido'}
              </Button>

              <div className="mt-4 text-xs text-gray-500 space-y-1">
                <p className="flex items-center gap-1">
                  <Lock className="h-3 w-3" /> Pago 100% seguro y encriptado
                </p>
                {metodo === 'transferencia' && (
                  <p className="text-purple-600 font-medium">
                    * Recordá subir el comprobante
                  </p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout