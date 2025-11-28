// src/pages/admin/ProductosList.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, ChevronLeft, ChevronRight } from 'lucide-react'
import useProductos from '@hooks/useProductos'
import { useToast } from '@context/ToastContext'
import productoService from '@services/productoService'
import ProductTable from '@components/admin/ProductTable'
import Button from '@components/common/Button'
import Input from '@components/common/Input'
import Card from '@components/common/Card'
import Loading from '@components/common/Loading'
import Modal from '@components/common/Modal'

const ProductosList = () => {
  const { success, error } = useToast()
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, producto: null })
  const [deleting, setDeleting] = useState(false)

  const { 
    productos, 
    loading, 
    error: loadError, 
    pagination,
    updateFilters,
    changePage,
    refresh
  } = useProductos()

  const handleSearch = (e) => {
    e.preventDefault()
    updateFilters({ query: searchQuery })
  }

  const handleDeleteClick = (producto) => {
    setDeleteModal({ isOpen: true, producto })
  }

  const handleDeleteConfirm = async () => {
    if (!deleteModal.producto) return

    try {
      setDeleting(true)
      const response = await productoService.delete(deleteModal.producto.id)
      
      if (response.success) {
        success('Producto eliminado correctamente')
        refresh()
        setDeleteModal({ isOpen: false, producto: null })
      }
    } catch (err) {
      error(err.message || 'Error al eliminar el producto')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Productos</h1>
          <p className="text-gray-600 mt-1">
            Gestiona el catálogo de productos
          </p>
        </div>
        <Link to="/admin/productos/nuevo">
          <Button icon={<Plus className="h-4 w-4" />}>
            Nuevo Producto
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="h-5 w-5" />}
              fullWidth
            />
          </div>
          <Button type="submit">
            Buscar
          </Button>
        </form>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="text-sm text-gray-600">Total Productos</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {pagination.total}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600">Productos en Stock</div>
          <div className="text-2xl font-bold text-green-600 mt-1">
            {productos.filter(p => p.stock > 0).length}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600">Sin Stock</div>
          <div className="text-2xl font-bold text-red-600 mt-1">
            {productos.filter(p => p.stock === 0).length}
          </div>
        </Card>
      </div>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <Loading text="Cargando productos..." />
        ) : loadError ? (
          <div className="text-center py-12 text-red-600">
            Error: {loadError}
          </div>
        ) : (
          <>
            <ProductTable 
              productos={productos} 
              onDelete={handleDeleteClick}
            />

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="px-6 py-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Mostrando {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} productos
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => changePage(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      icon={<ChevronLeft className="h-4 w-4" />}
                    >
                      Anterior
                    </Button>
                    
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                        let page
                        if (pagination.pages <= 5) {
                          page = i + 1
                        } else if (pagination.page <= 3) {
                          page = i + 1
                        } else if (pagination.page >= pagination.pages - 2) {
                          page = pagination.pages - 4 + i
                        } else {
                          page = pagination.page - 2 + i
                        }
                        
                        return (
                          <button
                            key={page}
                            onClick={() => changePage(page)}
                            className={`w-8 h-8 rounded ${
                              page === pagination.page
                                ? 'bg-primary-600 text-white'
                                : 'text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {page}
                          </button>
                        )
                      })}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => changePage(pagination.page + 1)}
                      disabled={pagination.page === pagination.pages}
                    >
                      Siguiente
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </Card>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, producto: null })}
        title="Eliminar Producto"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            ¿Estás seguro que deseas eliminar el producto{' '}
            <strong>{deleteModal.producto?.equipo} - {deleteModal.producto?.nombre}</strong>?
          </p>
          <p className="text-sm text-red-600">
            Esta acción no se puede deshacer.
          </p>
          
          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={() => setDeleteModal({ isOpen: false, producto: null })}
              disabled={deleting}
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteConfirm}
              loading={deleting}
            >
              Eliminar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default ProductosList