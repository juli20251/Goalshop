// src/pages/Catalogo.jsx
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import useProductos from '@hooks/useProductos'
import { useCarrito } from '@context/CarritoContext'
import { useToast } from '@context/ToastContext'
import ProductGrid from '@components/productos/ProductGrid'
import ProductFilters from '@components/productos/ProductFilters'
import Button from '@components/common/Button'

const Catalogo = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { addItem } = useCarrito()
  const { success } = useToast()

  // Obtener filtros desde URL
  const initialFilters = {
    query: searchParams.get('query') || '',
    pais: searchParams.get('pais') || '',
    liga: searchParams.get('liga') || '',
    categoria: searchParams.get('categoria') || '',
    color: searchParams.get('color') || '',
    precioMin: searchParams.get('precioMin') || '',
    precioMax: searchParams.get('precioMax') || '',
    orden: searchParams.get('orden') || 'created_at_desc',
    page: parseInt(searchParams.get('page')) || 1,
    limit: parseInt(searchParams.get('limit')) || 20
  }

  const { 
    productos, 
    loading, 
    error, 
    pagination,
    filters,
    updateFilters,
    changePage,
    resetFilters
  } = useProductos(initialFilters)

  // Sincronizar filtros con URL
  useEffect(() => {
    const params = {}
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params[key] = value
    })
    setSearchParams(params)
  }, [filters, setSearchParams])

  const handleFilterChange = (newFilters) => {
    updateFilters(newFilters)
  }

  const handleReset = () => {
    resetFilters()
    setSearchParams({})
  }

  const handleAddToCart = (producto) => {
    // Seleccionar el primer talle con stock disponible
    const talleDisponible = producto.talles?.find(t => t.stock > 0)
    if (talleDisponible) {
      addItem(producto, talleDisponible.talle, 1)
      success('Producto agregado al carrito')
    }
  }

  const handlePageChange = (newPage) => {
    changePage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Catálogo de Productos
          </h1>
          <p className="text-gray-600">
            {pagination.total > 0 
              ? `${pagination.total} productos encontrados` 
              : 'Explora nuestra colección de camisetas'
            }
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-3">
            <ProductFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleReset}
            />
          </aside>

          {/* Products Grid */}
          <main className="lg:col-span-9">
            {/* Results Info */}
            {!loading && productos.length > 0 && (
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Mostrando {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} productos
                </p>
              </div>
            )}

            {/* Grid */}
            <ProductGrid
              productos={productos}
              loading={loading}
              error={error}
              onAddToCart={handleAddToCart}
            />

            {/* Pagination */}
            {!loading && pagination.pages > 1 && (
              <div className="mt-12">
                <nav className="flex items-center justify-center gap-2">
                  {/* Previous Button */}
                  <Button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    variant="outline"
                    icon={<ChevronLeft className="h-4 w-4" />}
                  >
                    Anterior
                  </Button>

                  {/* Page Numbers */}
                  <div className="flex items-center gap-2">
                    {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                      .filter(page => {
                        // Mostrar primera, última, actual y 2 adyacentes
                        return page === 1 || 
                               page === pagination.pages || 
                               Math.abs(page - pagination.page) <= 2
                      })
                      .map((page, index, array) => {
                        // Agregar ellipsis si hay salto
                        const showEllipsisBefore = index > 0 && page - array[index - 1] > 1
                        
                        return (
                          <div key={page} className="flex items-center gap-2">
                            {showEllipsisBefore && (
                              <span className="px-2 text-gray-400">...</span>
                            )}
                            <button
                              onClick={() => handlePageChange(page)}
                              className={`
                                w-10 h-10 rounded-lg font-medium transition-all
                                ${page === pagination.page
                                  ? 'bg-primary-600 text-white'
                                  : 'border border-gray-300 text-gray-700 hover:border-gray-400'
                                }
                              `}
                            >
                              {page}
                            </button>
                          </div>
                        )
                      })
                    }
                  </div>

                  {/* Next Button */}
                  <Button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.pages}
                    variant="outline"
                  >
                    Siguiente
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </nav>

                {/* Page Info */}
                <p className="text-center text-sm text-gray-600 mt-4">
                  Página {pagination.page} de {pagination.pages}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Catalogo