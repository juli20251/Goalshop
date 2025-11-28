import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus } from 'lucide-react'
import { formatPrice } from '@utils/formatters'

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const subtotal = item.precio * item.cantidad

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity <= 0) {
      onRemove(item.id, item.talle)
    } else if (newQuantity <= item.stock) {
      onUpdateQuantity(item.id, item.talle, newQuantity)
    }
  }

  return (
    <div className="flex gap-4 py-6 border-b border-gray-200 last:border-0">
      {/* ⭐ IMAGEN CORREGIDA */}
      <Link to={`/producto/${item.id}`} className="flex-shrink-0">
        <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden hover:opacity-80 transition-opacity">
          <img
            src={item.imagen || `/images/productos/${item.id}.jpg`}
            alt={item.nombre}
            className="w-full h-full object-contain"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23f0f0f0" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" font-size="14" text-anchor="middle" dy=".3em" fill="%23999"%3ESin imagen%3C/text%3E%3C/svg%3E'
            }}
          />
        </div>
      </Link>

      {/* Información */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <Link 
              to={`/producto/${item.id}`}
              className="font-semibold text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
            >
              {item.nombre}
            </Link>
            <p className="text-sm text-gray-600 mt-1">{item.equipo}</p>
            <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
              <span>Talle: <strong>{item.talle}</strong></span>
              <span>•</span>
              <span className="text-primary-600 font-semibold">
                {formatPrice(item.precio)}
              </span>
            </div>
          </div>

          {/* Precio Total (Desktop) */}
          <div className="hidden md:block text-right">
            <p className="text-lg font-bold text-gray-900">
              {formatPrice(subtotal)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {item.cantidad} x {formatPrice(item.precio)}
            </p>
          </div>
        </div>

        {/* Controles */}
        <div className="flex items-center justify-between mt-4">
          {/* Cantidad */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(item.cantidad - 1)}
              className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center"
              disabled={item.cantidad <= 1}
            >
              <Minus className="h-4 w-4" />
            </button>
            
            <input
              type="number"
              min="1"
              max={item.stock}
              value={item.cantidad}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 1
                handleQuantityChange(val)
              }}
              className="w-16 text-center py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            
            <button
              onClick={() => handleQuantityChange(item.cantidad + 1)}
              className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center"
              disabled={item.cantidad >= item.stock}
            >
              <Plus className="h-4 w-4" />
            </button>

            <span className="text-xs text-gray-500 ml-2">
              {item.stock > item.cantidad 
                ? `(${item.stock} disponibles)` 
                : '(Máximo alcanzado)'
              }
            </span>
          </div>

          {/* Eliminar */}
          <button
            onClick={() => onRemove(item.id, item.talle)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Eliminar del carrito"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>

        {/* Precio Total (Mobile) */}
        <div className="md:hidden mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Subtotal:</span>
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(subtotal)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartItem