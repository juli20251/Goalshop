import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react'
import { useCarrito } from '@context/CarritoContext'
import { formatPrice } from '@utils/formatters'
import Button from '@components/common/Button'

const CartDrawer = () => {
  const navigate = useNavigate()
  const { 
    items, 
    isOpen, 
    closeCart, 
    removeItem, 
    updateQuantity, 
    getTotal 
  } = useCarrito()

  const total = getTotal()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  const handleViewCart = () => {
    closeCart()
    navigate('/carrito')
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col animate-slide-left">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Carrito ({items.length})
          </h2>
          <button
            onClick={closeCart}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
              <p className="text-gray-500 mb-2">Tu carrito está vacío</p>
              <Button onClick={() => {
                closeCart()
                navigate('/catalogo')
              }}>
                Ir al catálogo
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.talle}`} className="flex gap-4 pb-4 border-b">
                  {/* ⭐ IMAGEN CORREGIDA - Contenedor fijo + object-contain */}
                  <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={item.imagen || `/images/productos/${item.id}.jpg`}
                      alt={item.nombre}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23f0f0f0" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" font-size="14" text-anchor="middle" dy=".3em" fill="%23999"%3ESin imagen%3C/text%3E%3C/svg%3E'
                      }}
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">
                      {item.nombre}
                    </h3>
                    <p className="text-sm text-gray-500">{item.equipo}</p>
                    <p className="text-sm text-gray-500">Talle: {item.talle}</p>
                    <p className="text-primary-600 font-semibold mt-1">
                      {formatPrice(item.precio)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.talle, item.cantidad - 1)}
                        className="p-1 rounded hover:bg-gray-100 transition-colors"
                        disabled={item.cantidad <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      
                      <span className="w-8 text-center font-medium">
                        {item.cantidad}
                      </span>
                      
                      <button
                        onClick={() => updateQuantity(item.id, item.talle, item.cantidad + 1)}
                        className="p-1 rounded hover:bg-gray-100 transition-colors"
                        disabled={item.cantidad >= item.stock}
                      >
                        <Plus className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => removeItem(item.id, item.talle)}
                        className="ml-auto p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            {/* Total */}
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total:</span>
              <span className="text-primary-600">{formatPrice(total)}</span>
            </div>

            {/* Buttons */}
            <div className="space-y-2">
              <Button 
                onClick={handleCheckout}
                fullWidth
              >
                Finalizar Compra
              </Button>
              <Button 
                onClick={handleViewCart}
                variant="outline"
                fullWidth
              >
                Ver Carrito
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

// Animación para el drawer
const style = document.createElement('style')
style.textContent = `
  @keyframes slide-left {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }
  .animate-slide-left {
    animation: slide-left 0.3s ease-out;
  }
`
document.head.appendChild(style)

export default CartDrawer
