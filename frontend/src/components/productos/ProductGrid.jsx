// src/components/productos/ProductGrid.jsx
import ProductCard from './ProductCard'
import Loading from '@components/common/Loading'
import { Package } from 'lucide-react'

const ProductGrid = ({ productos, loading, error, onAddToCart }) => {
  if (loading) {
    return (
      <div className="py-12">
        <Loading text="Cargando productos..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
          <Package className="h-8 w-8 text-red-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Error al cargar productos
        </h3>
        <p className="text-gray-600">{error}</p>
      </div>
    )
  }

  if (!productos || productos.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          <Package className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No se encontraron productos
        </h3>
        <p className="text-gray-600">
          Intenta ajustar los filtros de búsqueda
        </p>
      </div>
    )
  }

  return (
    <div className="grid-products">
      {productos.map((producto) => (
        <ProductCard
          key={producto.id}
          producto={producto}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductGrid