import { useState } from 'react'
import { ShoppingCart, Share2, Package, Truck, Shield } from 'lucide-react'
import { formatPrice, formatStock } from '@utils/formatters'
import Button from '@components/common/Button'
import { useCarrito } from '@context/CarritoContext'
import { useToast } from '@context/ToastContext'
import FavoriteButton from "../FavoriteButton";

const ProductInfo = ({ producto }) => {
  const [selectedTalle, setSelectedTalle] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const { addItem } = useCarrito()
  const { success, error } = useToast()

  const stockInfo = formatStock(producto.stock)
  const talles = producto.talles || []
  const selectedTalleData = talles.find(t => t.talle === selectedTalle)
  const maxCantidad = selectedTalleData?.stock || 0

  const handleAddToCart = () => {
    if (!selectedTalle) {
      error('Por favor selecciona un talle')
      return
    }
    if (maxCantidad === 0) {
      error('Este talle no tiene stock disponible')
      return
    }
    if (cantidad > maxCantidad) {
      error(`Solo hay ${maxCantidad} unidades disponibles de este talle`)
      return
    }
    addItem(producto, selectedTalle, cantidad, maxCantidad)
    success(`${cantidad} producto(s) agregado(s) al carrito`)
    setSelectedTalle('')
    setCantidad(1)
  }

  const handleWhatsApp = () => {
    const mensaje = `Hola, estoy interesado en la camiseta ${producto.equipo} - ${producto.nombre} (${producto.temporada})`
    const url = `https://wa.me/5491112345678?text=${encodeURIComponent(mensaje)}`
    window.open(url, '_blank')
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500">
        <span>{producto.pais}</span>
        <span className="mx-2">›</span>
        <span>{producto.liga}</span>
        <span className="mx-2">›</span>
        <span className="text-gray-900">{producto.equipo}</span>
      </div>

      {/* Título */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{producto.nombre}</h1>
        <p className="text-lg text-gray-600">{producto.equipo}</p>
      </div>

      {/* Precio y Stock */}
      <div className="flex items-center justify-between border-y py-4">
        <div>
          <div className="text-4xl font-bold text-primary-600">{formatPrice(producto.precio)}</div>
          <p className="text-sm text-gray-500 mt-1">Precio por unidad</p>
        </div>
        <div className="text-right">
          <span className={`badge badge-${stockInfo.color}`}>{stockInfo.label}</span>
          <p className="text-sm text-gray-500 mt-1">{producto.stock} unidades totales</p>
        </div>
      </div>

      {/* Detalles */}
      <div className="space-y-3">
        <div className="flex items-center text-sm">
          <span className="text-gray-500 w-32">Temporada:</span>
          <span className="font-medium text-gray-900">{producto.temporada}</span>
        </div>
        <div className="flex items-center text-sm">
          <span className="text-gray-500 w-32">Categoría:</span>
          <span className="font-medium text-gray-900 capitalize">{producto.categoria}</span>
        </div>
        <div className="flex items-center text-sm">
          <span className="text-gray-500 w-32">Color:</span>
          <span className="font-medium text-gray-900 capitalize">{producto.color_principal}</span>
        </div>
      </div>

      {/* Selección de Talle */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Selecciona tu talle:</label>
        <div className="grid grid-cols-6 gap-2">
          {talles.map((talle) => {
            const isSelected = selectedTalle === talle.talle
            const hasStock = talle.stock > 0
            return (
              <button
                key={talle.talle}
                onClick={() => {
                  if (hasStock) {
                    setSelectedTalle(talle.talle)
                    setCantidad(1)
                  }
                }}
                disabled={!hasStock}
                className={`
                  py-3 rounded-lg border-2 font-medium transition-all
                  ${isSelected 
                    ? 'border-primary-600 bg-primary-50 text-primary-700' 
                    : hasStock
                      ? 'border-gray-300 hover:border-gray-400'
                      : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                {talle.talle}
                {!hasStock && <div className="text-xs mt-0.5">Sin stock</div>}
                {hasStock && <div className="text-xs mt-0.5 text-gray-500">{talle.stock} disp.</div>}
              </button>
            )
          })}
        </div>
        {selectedTalleData && (
          <p className="text-sm text-gray-500 mt-2">
            ⭐ Stock disponible del talle {selectedTalle}: <strong>{selectedTalleData.stock} unidades</strong>
          </p>
        )}
      </div>

      {/* Cantidad */}
      {selectedTalle && maxCantidad > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Cantidad:</label>
          <div className="flex items-center gap-3">
            <button onClick={() => setCantidad(Math.max(1, cantidad - 1))} disabled={cantidad <= 1} className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">-</button>
            <input
              type="number"
              min="1"
              max={maxCantidad}
              value={cantidad}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 1
                setCantidad(Math.min(maxCantidad, Math.max(1, val)))
              }}
              className="w-20 text-center py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button onClick={() => setCantidad(Math.min(maxCantidad, cantidad + 1))} disabled={cantidad >= maxCantidad} className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">+</button>
            <span className="text-sm text-gray-500">{cantidad >= maxCantidad ? '(Máximo alcanzado)' : `(Máx: ${maxCantidad})`}</span>
          </div>
        </div>
      )}

      {/* Botones de acción */}
      <div className="space-y-3">
        <Button onClick={handleAddToCart} fullWidth size="lg" icon={<ShoppingCart className="h-5 w-5" />} disabled={!selectedTalle || maxCantidad === 0}>
          Agregar al Carrito
        </Button>

        <Button onClick={handleWhatsApp} variant="outline" fullWidth size="lg">
          Consultar por WhatsApp
        </Button>

        {/* 🔹 Botón de Favorito grande con texto */}
        <div className="grid grid-cols-2 gap-3">
          <FavoriteButton
            productoId={producto.id}
            showText={true}
            className="flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          />
          <button className="flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Share2 className="h-5 w-5" />
            <span className="text-sm font-medium">Compartir</span>
          </button>
        </div>
      </div>

      {/* Descripción */}
      {producto.descripcion && (
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold mb-3">Descripción</h3>
          <p className="text-gray-600 leading-relaxed">{producto.descripcion}</p>
        </div>
      )}

      {/* Beneficios */}
      <div className="border-t pt-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
            <Truck className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900">Envío a todo el país</h4>
            <p className="text-sm text-gray-600">Entrega en 3-5 días hábiles</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
            <Package className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900">Producto oficial</h4>
            <p className="text-sm text-gray-600">100% original con garantía</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
            <Shield className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900">Compra protegida</h4>
            <p className="text-sm text-gray-600">30 días para cambios y devoluciones</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductInfo
