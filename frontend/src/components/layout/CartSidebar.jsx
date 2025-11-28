// src/components/layout/CartSidebar.jsx
import { Link } from 'react-router-dom'
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCarrito } from '@context/CarritoContext'
import Button from '@components/common/Button'
import { formatPrice } from '@utils/formatters'

const CartSidebar = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotal } = useCarrito()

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

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-gray-900">
            Carrito ({items.reduce((sum, item) => sum + item.cantidad, 0)})
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
              <p className="text-gray-600 mb-2">Tu carrito está vacío</p>
              <button
                onClick={closeCart}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div 
                  key={`${item.producto.id}-${item.talle}`}
                  className="flex gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  {/* Imagen */}
                  <Link
                    to={`/producto/${item.producto.id}`}
                    onClick={closeCart}
                    className="flex-shrink-0"
                  >
                    <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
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

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/producto/${item.producto.id}`}
                      onClick={closeCart}
                      className="font-semibold text-sm text-gray-900 hover:text-primary-600 transition-colors block truncate"
                    >
                      {item.producto.equipo}
                    </Link>
                    <p className="text-xs text-gray-600 mb-2">
                      {item.talle ? `Talle: ${item.talle}` : 'Sin talle'}
                    </p>

                    <div className="flex items-center justify-between">
                      {/* Controles de cantidad */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.producto.id, item.talle, item.cantidad - 1)}
                          className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded hover:bg-white transition-colors"
                          disabled={item.cantidad <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.cantidad}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.producto.id, item.talle, item.cantidad + 1)}
                          className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded hover:bg-white transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Precio y eliminar */}
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-primary-600">
                          {formatPrice(item.producto.precio * item.cantidad)}
                        </span>
                        <button
                          onClick={() => removeItem(item.producto.id, item.talle)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                {formatPrice(getTotal())}
              </span>
            </div>

            <Link to="/checkout" onClick={closeCart}>
              <Button fullWidth size="lg">
                Finalizar Compra
              </Button>
            </Link>

            <Link to="/carrito" onClick={closeCart}>
              <Button fullWidth variant="outline">
                Ver Carrito Completo
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

export default CartSidebar