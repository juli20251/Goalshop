// src/pages/admin/PedidoDetalle.jsx
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Package, User, MapPin, CreditCard, Calendar } from 'lucide-react'
import pedidoService from '@services/pedidoService'
import { useToast } from '@context/ToastContext'
import { formatPrice, formatDateTime } from '@utils/formatters'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loading from '@components/common/Loading'

const PedidoDetalle = () => {
  const { id } = useParams()
  const { success, error } = useToast()
  const [pedido, setPedido] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    loadPedido()
  }, [id])

  const loadPedido = async () => {
    try {
      setLoading(true)
      const response = await pedidoService.getById(id)
      
      if (response.success) {
        setPedido(response.data)
      }
    } catch (err) {
      error(err.message || 'Error al cargar el pedido')
    } finally {
      setLoading(false)
    }
  }

  const handleEstadoChange = async (nuevoEstado) => {
    try {
      setUpdating(true)
      const response = await pedidoService.updateEstado(id, nuevoEstado)
      
      if (response.success) {
        success('Estado actualizado correctamente')
        setPedido(response.data)
      }
    } catch (err) {
      error(err.message || 'Error al actualizar estado')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return <Loading fullScreen text="Cargando pedido..." />
  }

  if (!pedido) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Pedido no encontrado</p>
        <Link to="/admin/pedidos" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
          Volver a Pedidos
        </Link>
      </div>
    )
  }

  const getEstadoBadge = (estado) => {
    const badges = {
      pendiente: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pendiente' },
      pagado: { bg: 'bg-green-100', text: 'text-green-800', label: 'Pagado' },
      cancelado: { bg: 'bg-red-100', text: 'text-red-800', label: 'Cancelado' },
      enviado: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Enviado' }
    }
    return badges[estado] || badges.pendiente
  }

  const estadoBadge = getEstadoBadge(pedido.estado)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link 
            to="/admin/pedidos"
            className="inline-flex items-center text-sm text-gray-600 hover:text-primary-600 mb-2"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver a Pedidos
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Pedido #{pedido.id}
          </h1>
          <p className="text-gray-600 mt-1">
            Creado el {formatDateTime(pedido.created_at)}
          </p>
        </div>
        
        <span className={`px-4 py-2 rounded-full text-sm font-medium ${estadoBadge.bg} ${estadoBadge.text}`}>
          {estadoBadge.label}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Info Principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Items del Pedido */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Package className="h-5 w-5 text-gray-600" />
              <h2 className="text-xl font-semibold text-gray-900">Productos</h2>
            </div>

            <div className="space-y-4">
              {pedido.items?.map((item, index) => (
                <div key={index} className="flex items-center gap-4 pb-4 border-b last:border-0">
                  <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                    <Package className="h-8 w-8 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">{item.producto_nombre || item.producto_equipo}</p>
                    <p className="text-sm text-gray-600">Talle: {item.talle} • Cantidad: {item.cantidad}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      {formatPrice(item.precio_unitario * item.cantidad)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatPrice(item.precio_unitario)} c/u
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-6 pt-6 border-t space-y-2">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary-600">{formatPrice(pedido.total)}</span>
              </div>
            </div>
          </Card>

          {/* Cambiar Estado */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Cambiar Estado</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['pendiente', 'pagado', 'enviado', 'cancelado'].map(estado => {
                const badge = getEstadoBadge(estado)
                return (
                  <Button
                    key={estado}
                    onClick={() => handleEstadoChange(estado)}
                    variant={pedido.estado === estado ? 'primary' : 'outline'}
                    disabled={pedido.estado === estado || updating}
                    fullWidth
                  >
                    {badge.label}
                  </Button>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Info del Cliente */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <User className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Cliente</h2>
            </div>
            <div className="space-y-3 text-sm">
              {pedido.nombre && (
                <div>
                  <p className="text-gray-600">Nombre</p>
                  <p className="font-medium text-gray-900">{pedido.nombre}</p>
                </div>
              )}
              {pedido.email && (
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{pedido.email}</p>
                </div>
              )}
              {pedido.telefono && (
                <div>
                  <p className="text-gray-600">Teléfono</p>
                  <p className="font-medium text-gray-900">{pedido.telefono}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Método de Pago */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Pago</h2>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Método</p>
                <p className="font-medium text-gray-900 capitalize">
                  {pedido.metodo_pago === 'mercadopago' ? 'Mercado Pago' : 'WhatsApp'}
                </p>
              </div>
              {pedido.mp_payment_id && (
                <div>
                  <p className="text-gray-600">ID de Pago</p>
                  <p className="font-medium text-gray-900 text-xs">{pedido.mp_payment_id}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Fechas */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Fechas</h2>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Creado</p>
                <p className="font-medium text-gray-900">{formatDateTime(pedido.created_at)}</p>
              </div>
              {pedido.updated_at !== pedido.created_at && (
                <div>
                  <p className="text-gray-600">Última actualización</p>
                  <p className="font-medium text-gray-900">{formatDateTime(pedido.updated_at)}</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PedidoDetalle