// src/pages/Producto.jsx
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Truck, Shield, RefreshCw } from 'lucide-react'
import productoService from '@services/productoService'
import { useCarrito } from '@context/CarritoContext'
import { useToast } from '@context/ToastContext'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import Loading from '@components/common/Loading'
import FavoriteButton from '@components/FavoriteButton'
import { formatPrice } from '@utils/formatters'

const Producto = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCarrito()
  const { success, error: showError } = useToast()

  const [producto, setProducto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedTalle, setSelectedTalle] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const [imagenActual, setImagenActual] = useState(0)

  useEffect(() => {
    loadProducto()
  }, [id])

  const loadProducto = async () => {
    try {
      setLoading(true)
      const response = await productoService.getById(id)
      if (response.success) {
        setProducto(response.data)
        
        // Seleccionar el primer talle con stock
        const talleDisponible = response.data.talles?.find(t => t.stock > 0)
        if (talleDisponible) {
          setSelectedTalle(talleDisponible.talle)
        }
      }
    } catch (error) {
      console.error('Error loading producto:', error)
      showError('Error al cargar el producto')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!selectedTalle && producto.talles && producto.talles.length > 0) {
      showError('Por favor selecciona un talle')
      return
    }

    const talle = producto.talles?.find(t => t.talle === selectedTalle)
    if (talle && talle.stock < cantidad) {
      showError('Stock insuficiente')
      return
    }

    addItem(producto, selectedTalle || null, cantidad)
    success(`${cantidad} ${cantidad === 1 ? 'producto agregado' : 'productos agregados'} al carrito`)
  }

  // Función para construir URL de imagen correcta
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return '/images/placeholder.jpg'
    if (imageUrl.startsWith('http')) return imageUrl
    return `http://localhost/goalshop/backend/public/${imageUrl}`
  }

  if (loading) {
    return <Loading fullScreen />
  }

  if (!producto) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Producto no encontrado</h1>
        <Button onClick={() => navigate('/catalogo')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver al catálogo
        </Button>
      </div>
    )
  }

  const imagenes = producto.imagenes || []
  const stockTotal = producto.talles?.reduce((sum, t) => sum + parseInt(t.stock || 0), 0) || producto.stock || 0
  const talleSeleccionado = producto.talles?.find(t => t.talle === selectedTalle)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Botón volver */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="mr-2 h-5 w-5" />
        Volver
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Galería de imágenes */}
        <div>
          {/* Imagen principal */}
          <Card className="mb-4 overflow-hidden">
            <div className="aspect-square bg-gray-100 relative">
              <img
                src={getImageUrl(imagenes[imagenActual]?.url || producto.imagen_principal)}
                alt={producto.nombre || producto.equipo}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/placeholder.jpg'
                }}
              />
              
              {/* Botón de favoritos flotante */}
              <div className="absolute top-4 right-4">
                <FavoriteButton productoId={producto.id} className="shadow-lg" />
              </div>

              {stockTotal <= 0 && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                  <div className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold text-xl">
                    SIN STOCK
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Miniaturas */}
          {imagenes.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {imagenes.map((img, index) => (
                <button
                  key={img.id || index}
                  onClick={() => setImagenActual(index)}
                  className={`aspect-square border-2 rounded-lg overflow-hidden transition-colors ${
                    index === imagenActual ? 'border-primary-600' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={getImageUrl(img.url)}
                    alt={`${producto.nombre} - ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/placeholder.jpg'
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Información del producto */}
        <div>
          <div className="mb-4">
            <p className="text-sm text-gray-500 uppercase mb-2">{producto.liga}</p>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{producto.equipo}</h1>
            <p className="text-xl text-gray-600">{producto.tipo || producto.categoria}</p>
          </div>

          <div className="mb-6">
            <span className="text-4xl font-bold text-primary-600">
              {formatPrice(producto.precio)}
            </span>
          </div>

          {/* Descripción */}
          {producto.descripcion && (
            <div className="mb-6">
              <p className="text-gray-700">{producto.descripcion}</p>
            </div>
          )}

          {/* Selector de talle */}
          {producto.talles && producto.talles.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Seleccionar Talle
              </label>
              <div className="grid grid-cols-4 gap-2">
                {producto.talles.map((talle) => (
                  <button
                    key={talle.talle}
                    onClick={() => setSelectedTalle(talle.talle)}
                    disabled={talle.stock <= 0}
                    className={`
                      py-3 px-4 border-2 rounded-lg font-medium transition-all
                      ${selectedTalle === talle.talle
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-gray-400'
                      }
                      ${talle.stock <= 0 ? 'opacity-50 cursor-not-allowed line-through' : 'cursor-pointer'}
                    `}
                  >
                    {talle.talle}
                    {talle.stock <= 0 && <span className="block text-xs">Sin stock</span>}
                  </button>
                ))}
              </div>
              {talleSeleccionado && (
                <p className="text-sm text-gray-600 mt-2">
                  Stock disponible: {talleSeleccionado.stock} unidades
                </p>
              )}
            </div>
          )}

          {/* Selector de cantidad */}
          {stockTotal > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cantidad
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <input
                  type="number"
                  value={cantidad}
                  onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center border border-gray-300 rounded-lg py-2"
                  min="1"
                  max={talleSeleccionado?.stock || stockTotal}
                />
                <button
                  onClick={() => setCantidad(Math.min(talleSeleccionado?.stock || stockTotal, cantidad + 1))}
                  className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Botones de acción */}
          <div className="space-y-3 mb-8">
            <Button
              fullWidth
              size="lg"
              onClick={handleAddToCart}
              disabled={stockTotal <= 0 || (producto.talles?.length > 0 && !selectedTalle)}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {stockTotal <= 0 ? 'Sin Stock' : 'Agregar al Carrito'}
            </Button>
          </div>

          {/* Características */}
          <Card className="bg-gray-50">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Truck className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Envío a todo el país</h3>
                  <p className="text-sm text-gray-600">Recibilo en 3-5 días hábiles</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Compra protegida</h3>
                  <p className="text-sm text-gray-600">Productos 100% originales</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RefreshCw className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Cambios y devoluciones</h3>
                  <p className="text-sm text-gray-600">Tenés 30 días desde que lo recibís</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Producto