// src/pages/admin/PedidosList.jsx
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, ChevronLeft, ChevronRight } from 'lucide-react'
import pedidoService from '@services/pedidoService'
import OrderTable from '@components/admin/OrderTable'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import Loading from '@components/common/Loading'

const PedidosList = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [pedidos, setPedidos] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    pages: 1
  })

  const [filters, setFilters] = useState({
    estado: searchParams.get('estado') || '',
    metodo_pago: searchParams.get('metodo_pago') || '',
    page: parseInt(searchParams.get('page')) || 1
  })

  useEffect(() => {
    loadPedidos()
  }, [filters])

  useEffect(() => {
    const params = {}
    if (filters.estado) params.estado = filters.estado
    if (filters.metodo_pago) params.metodo_pago = filters.metodo_pago
    if (filters.page > 1) params.page = filters.page
    setSearchParams(params)
  }, [filters])

  const loadPedidos = async () => {
    try {
      setLoading(true)
      const response = await pedidoService.getAll(filters)
      
      if (response.success) {
        setPedidos(response.data.pedidos)
        setPagination({
          total: response.data.total,
          page: response.data.page,
          limit: response.data.limit,
          pages: response.data.pages
        })
      }
    } catch (error) {
      console.error('Error loading pedidos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }))
  }

  const handlePageChange = (page) => {
    setFilters(prev => ({ ...prev, page }))
  }

  const estadoStats = {
    pendiente: pedidos.filter(p => p.estado === 'pendiente').length,
    pagado: pedidos.filter(p => p.estado === 'pagado').length,
    enviado: pedidos.filter(p => p.estado === 'enviado').length,
    cancelado: pedidos.filter(p => p.estado === 'cancelado').length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pedidos</h1>
        <p className="text-gray-600 mt-1">
          Gestiona los pedidos de la tienda
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-sm text-gray-600">Total Pedidos</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {pagination.total}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600">Pendientes</div>
          <div className="text-2xl font-bold text-yellow-600 mt-1">
            {estadoStats.pendiente}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600">Pagados</div>
          <div className="text-2xl font-bold text-green-600 mt-1">
            {estadoStats.pagado}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600">Enviados</div>
          <div className="text-2xl font-bold text-blue-600 mt-1">
            {estadoStats.enviado}
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center gap-4">
          <Filter className="h-5 w-5 text-gray-500" />
          <div className="flex-1 flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estado
              </label>
              <select
                value={filters.estado}
                onChange={(e) => handleFilterChange('estado', e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Todos</option>
                <option value="pendiente">Pendiente</option>
                <option value="pagado">Pagado</option>
                <option value="enviado">Enviado</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Método de Pago
              </label>
              <select
                value={filters.metodo_pago}
                onChange={(e) => handleFilterChange('metodo_pago', e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Todos</option>
                <option value="mercadopago">Mercado Pago</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
          </div>

          {(filters.estado || filters.metodo_pago) && (
            <Button
              variant="outline"
              onClick={() => setFilters({ estado: '', metodo_pago: '', page: 1 })}
            >
              Limpiar Filtros
            </Button>
          )}
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <Loading text="Cargando pedidos..." />
        ) : (
          <>
            <OrderTable pedidos={pedidos} />

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="px-6 py-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Mostrando {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} pedidos
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      icon={<ChevronLeft className="h-4 w-4" />}
                    >
                      Anterior
                    </Button>
                    
                    <span className="text-sm text-gray-600">
                      Página {pagination.page} de {pagination.pages}
                    </span>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(pagination.page + 1)}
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
    </div>
  )
}

export default PedidosList