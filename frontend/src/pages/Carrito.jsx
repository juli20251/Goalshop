// src/pages/Carrito.jsx
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCarrito } from '@context/CarritoContext'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import { formatPrice } from '@utils/formatters'

const Carrito = () => {
  const navigate = useNavigate()
  const { items, updateQuantity, removeItem, getTotal } = useCarrito()

  // ✅ SIEMPRE $5,000 de envío
  const subtotal = getTotal()
  const envio = 5000
  const total = subtotal + envio

  // Función para construir URL de imagen correcta
  const getImageUrl = (producto) => {
    if (!producto) return '/images/placeholder.jpg'
    
    if (producto.imagen_principal) {
      if (producto.imagen_principal.startsWith('http')) {
        return producto.imagen_principal
      }
      return `http://localhost/goalshop/backend/public/${producto.imagen_principal}`
    }
    
    return '/images/placeholder.jpg'
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
            <ShoppingBag className="h-10 w-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Tu carrito está vacío
          </h1>
          <p className="text-gray-600 mb-8">
            Agrega productos para empezar tu compra
          </p>
          <Link to="/catalogo">
            <Button>
              Explorar Catálogo
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Carrito de Compras
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de productos */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={`${item.producto.id}-${item.talle}`} className="p-4">
              <div className="flex gap-4">
                {/* Imagen del producto */}
                <Link 
                  to={`/producto/${item.producto.id}`}
                  className="flex-shrink-0"
                >
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={getImageUrl(item.producto)}
                      alt={item.producto.nombre || item.producto.equipo}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = '/images/placeholder.jpg'
                      }}
                    />
                  </div>
                </Link>

                {/* Información del producto */}
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link 
                        to={`/producto/${item.producto.id}`}
                        className="font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                      >
                        {item.producto.equipo}
                      </Link>
                      <p className="text-sm text-gray-600">
                        {item.producto.tipo || item.producto.categoria}
                        {item.talle && ` - Talle: ${item.talle}`}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.producto.id, item.talle)}
                      className="text-gray-400 hover:text-red-600 transition-colors p-1"
                      title="Eliminar del carrito"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Controles de cantidad */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.producto.id, item.talle, Math.max(1, item.cantidad - 1))}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                        disabled={item.cantidad <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-12 text-center font-medium">
                        {item.cantidad}
                      </span>
                      <button
                        onClick={() => {
                          // Obtener stock disponible
                          const stockDisponible = item.talle 
                            ? item.producto.talles?.find(t => t.talle === item.talle)?.stock || item.producto.stock || 0
                            : item.producto.stock || 0
                          
                          // Solo aumentar si no excede el stock
                          if (item.cantidad < stockDisponible) {
                            updateQuantity(item.producto.id, item.talle, item.cantidad + 1)
                          }
                        }}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={(() => {
                          const stockDisponible = item.talle 
                            ? item.producto.talles?.find(t => t.talle === item.talle)?.stock || item.producto.stock || 0
                            : item.producto.stock || 0
                          return item.cantidad >= stockDisponible
                        })()}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Precio y aviso de stock */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary-600">
                        {formatPrice(parseFloat(item.producto.precio) * parseInt(item.cantidad))}
                      </p>
                      {item.cantidad > 1 && (
                        <p className="text-xs text-gray-500">
                          {formatPrice(parseFloat(item.producto.precio))} c/u
                        </p>
                      )}
                      {(() => {
                        const stockDisponible = item.talle 
                          ? item.producto.talles?.find(t => t.talle === item.talle)?.stock || item.producto.stock || 0
                          : item.producto.stock || 0
                        
                        if (item.cantidad >= stockDisponible) {
                          return (
                            <p className="text-xs text-orange-600 font-medium mt-1">
                              Stock máximo alcanzado
                            </p>
                          )
                        }
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Resumen del pedido */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Resumen del Pedido
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.reduce((sum, item) => sum + item.cantidad, 0)} productos)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Envío</span>
                <span className="font-medium">{formatPrice(envio)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary-600">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>

            <Button
              fullWidth
              size="lg"
              onClick={() => navigate('/checkout')}
              className="mb-4"
            >
              Finalizar Compra
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Link to="/catalogo">
              <Button
                fullWidth
                variant="outline"
              >
                Seguir Comprando
              </Button>
            </Link>

            {/* Información adicional */}
            <div className="mt-6 pt-6 border-t space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <ShoppingBag className="h-5 w-5 text-primary-600 flex-shrink-0" />
                <p>Costo de envío: {formatPrice(envio)}</p>
              </div>
              <div className="flex items-start gap-2">
                <svg className="h-5 w-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>Compra 100% segura</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Carrito