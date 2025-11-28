// src/pages/MisPedidos.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, Clock, CheckCircle, XCircle, Truck, Eye, ShoppingBag } from 'lucide-react'
import pedidoService from '@services/pedidoService'
import productoService from '@services/productoService'
import Card from '@components/common/Card'
import Loading from '@components/common/Loading'
import { formatPrice } from '@utils/formatters'

const MisPedidos = () => {
  console.log('🔵 MisPedidos component MOUNTED')
  const [pedidos, setPedidos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [productosCache, setProductosCache] = useState({}) // Cache de productos

  useEffect(() => {
    loadPedidos()
  }, [])

  const loadPedidos = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await pedidoService.getMisPedidos()
      
      console.log('✅ Respuesta completa:', response)
      console.log('✅ Pedidos array:', response.data?.pedidos)
      
      if (response.success && response.data) {
        const pedidosData = response.data.pedidos || []
        console.log('✅ Pedidos a mostrar:', pedidosData)
        
        // Debug: ver estructura completa de un pedido
        if (pedidosData.length > 0) {
          console.log('🔍 Estructura del primer pedido:', pedidosData[0])
          console.log('💳 Método de pago del primer pedido:', pedidosData[0].metodo_pago)
        }
        
        // Obtener IDs únicos de productos
        const productosIds = new Set()
        pedidosData.forEach(pedido => {
          pedido.items?.forEach(item => {
            if (item.producto_id) {
              productosIds.add(item.producto_id)
            }
          })
        })
        
        console.log('📦 Productos a cargar:', Array.from(productosIds))
        
        // Cargar información de productos
        const productosPromises = Array.from(productosIds).map(id => 
          productoService.getById(id).catch(err => {
            console.warn(`⚠️ No se pudo cargar producto ${id}:`, err)
            return null
          })
        )
        
        const productosResponses = await Promise.all(productosPromises)
        
        // Crear cache de productos
        const cache = {}
        productosResponses.forEach(response => {
          if (response?.success && response.data) {
            cache[response.data.id] = response.data
          }
        })
        
        console.log('✅ Cache de productos:', cache)
        setProductosCache(cache)
        setPedidos(Array.isArray(pedidosData) ? pedidosData : [])
      } else {
        setError(response.message || 'No se pudieron cargar los pedidos')
      }
    } catch (err) {
      console.error('❌ Error loading pedidos:', err)
      setError(err.message || 'Error al cargar los pedidos')
    } finally {
      setLoading(false)
    }
  }

  const getEstadoInfo = (estado) => {
    const estados = {
      pendiente: {
        label: 'Pendiente',
        color: 'bg-yellow-100 text-yellow-800',
        icon: Clock
      },
      pagado: {
        label: 'Pagado',
        color: 'bg-green-100 text-green-800',
        icon: CheckCircle
      },
      enviado: {
        label: 'Enviado',
        color: 'bg-blue-100 text-blue-800',
        icon: Truck
      },
      entregado: {
        label: 'Entregado',
        color: 'bg-green-100 text-green-800',
        icon: Package
      },
      cancelado: {
        label: 'Cancelado',
        color: 'bg-red-100 text-red-800',
        icon: XCircle
      }
    }
    return estados[estado?.toLowerCase()] || estados.pendiente
  }

  const formatFecha = (fecha) => {
    if (!fecha) return 'Fecha no disponible'
    
    try {
      const date = new Date(fecha)
      return date.toLocaleDateString('es-AR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch (err) {
      return 'Fecha inválida'
    }
  }

  const getImageUrl = (item) => {
    // Intentar obtener la imagen del cache de productos
    const producto = productosCache[item.producto_id]
    
    if (producto?.imagen_principal) {
      const img = producto.imagen_principal.trim()
      console.log('✅ Imagen encontrada en cache:', img)
      
      if (img.startsWith('http://') || img.startsWith('https://')) {
        return img
      }
      
      return `http://localhost/goalshop/backend/public/${img}`
    }
    
    // Verificar si hay imagen_principal directamente en el item
    if (item.imagen_principal) {
      const itemImg = item.imagen_principal.trim()
      
      if (itemImg.startsWith('http://') || itemImg.startsWith('https://')) {
        return itemImg
      }
      
      return `http://localhost/goalshop/backend/public/${itemImg}`
    }
    
    // Fallback a placeholder
    console.log('⚠️ No image found for producto_id:', item.producto_id)
    return 'https://via.placeholder.com/300x300?text=Sin+Imagen'
  }

  if (loading) {
    return <Loading fullScreen />
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{error}</h2>
        <button 
          onClick={loadPedidos}
          className="text-primary-600 hover:text-primary-700 font-medium"
        >
          Intentar de nuevo
        </button>
      </div>
    )
  }

  if (pedidos.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No tienes pedidos aún
          </h2>
          <p className="text-gray-600 mb-8">
            Cuando realices tu primera compra, aparecerá aquí
          </p>
          <Link
            to="/catalogo"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            Explorar Catálogo
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mis Pedidos</h1>
        <p className="text-gray-600">
          Historial completo de tus compras ({pedidos.length} {pedidos.length === 1 ? 'pedido' : 'pedidos'})
        </p>
      </div>

      <div className="space-y-4">
        {pedidos.map((pedido) => {
          const estadoInfo = getEstadoInfo(pedido.estado)
          const EstadoIcon = estadoInfo.icon

          return (
            <Card key={pedido.id} className="p-6 hover:shadow-lg transition-shadow">
              {/* Header del pedido */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 pb-4 border-b">
                <div className="mb-4 md:mb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">
                      Pedido #{pedido.id}
                    </h3>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${estadoInfo.color}`}>
                      <EstadoIcon className="h-3 w-3" />
                      {estadoInfo.label}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {formatFecha(pedido.created_at)}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Total</p>
                  <p className="text-2xl font-bold text-primary-600">
                    {formatPrice(parseFloat(pedido.total) || 0)}
                  </p>
                </div>
              </div>

              {/* Productos del pedido */}
              {pedido.items && pedido.items.length > 0 && (
                <div className="space-y-3 mb-4">
                  {pedido.items.map((item, index) => {
                    const imageUrl = getImageUrl(item)
                    
                    return (
                      <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={imageUrl}
                            alt={item.nombre || 'Producto'}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              console.error('❌ Image failed to load:', imageUrl)
                              e.target.onerror = null
                              e.target.src = 'https://via.placeholder.com/300x300?text=Sin+Imagen'
                            }}
                            onLoad={() => {
                              console.log('✅ Image loaded successfully:', imageUrl)
                            }}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 truncate">
                            {item.nombre || 'Producto'}
                          </h4>
                          <div className="flex flex-wrap gap-3 text-sm text-gray-600 mt-1">
                            {item.talle && (
                              <>
                                <span>Talle: {item.talle}</span>
                                <span>•</span>
                              </>
                            )}
                            <span>Cantidad: {item.cantidad || 1}</span>
                            <span>•</span>
                            <span className="font-semibold text-gray-900">
                              {formatPrice((parseFloat(item.precio_unitario) || 0) * (parseInt(item.cantidad) || 1))}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Info de envío */}
              {pedido.direccion && (
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    Datos de Envío
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                    {pedido.nombre && (
                      <div>
                        <span className="font-medium">Nombre:</span> {pedido.nombre}
                      </div>
                    )}
                    {pedido.telefono && (
                      <div>
                        <span className="font-medium">Teléfono:</span> {pedido.telefono}
                      </div>
                    )}
                    <div className="md:col-span-2">
                      <span className="font-medium">Dirección:</span> {pedido.direccion}
                      {pedido.ciudad && `, ${pedido.ciudad}`}
                      {pedido.provincia && `, ${pedido.provincia}`}
                      {pedido.codigo_postal && ` (CP: ${pedido.codigo_postal})`}
                    </div>
                  </div>
                </div>
              )}

              {/* Métodos de pago */}
              <div className="border-t pt-4 mt-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="text-sm">
                    <span className="text-gray-600">Método de pago:</span>
                    <span className="ml-2 font-medium text-gray-900 capitalize">
                      {pedido.metodo_pago === 'mercadopago' ? 'Mercado Pago' : 
                       pedido.metodo_pago === 'transferencia' ? 'Transferencia Bancaria' :
                       pedido.metodo_pago === 'whatsapp' ? 'WhatsApp' :
                       pedido.metodo_pago || 'No especificado'}
                    </span>
                  </div>

                  {pedido.estado === 'pendiente' && pedido.metodo_pago === 'mercadopago' && (
                    <Link
                      to={`/pago-ficticio/${pedido.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium text-sm"
                    >
                      <Eye className="h-4 w-4" />
                      Ver Detalles
                    </Link>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default MisPedidos