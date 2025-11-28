// src/pages/admin/Dashboard.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, ShoppingCart, TrendingUp, DollarSign, Plus, Eye } from 'lucide-react'
import productoService from '@services/productoService'
import pedidoService from '@services/pedidoService'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loading from '@components/common/Loading'
import { formatPrice, formatDate } from '@utils/formatters'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProductos: 0,
    totalPedidos: 0,
    pedidosPendientes: 0,
    ventasMes: 0
  })
  const [recentProducts, setRecentProducts] = useState([])
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)

      // Cargar productos
      const productosRes = await productoService.getAll({ limit: 5 })
      if (productosRes.success) {
        setRecentProducts(productosRes.data.productos)
        setStats(prev => ({ ...prev, totalProductos: productosRes.data.total }))
      }

      // Cargar pedidos
      const pedidosRes = await pedidoService.getAll({ limit: 5 })
      if (pedidosRes.success) {
        setRecentOrders(pedidosRes.data.pedidos)
        setStats(prev => ({ 
          ...prev, 
          totalPedidos: pedidosRes.data.total,
          pedidosPendientes: pedidosRes.data.pedidos.filter(p => p.estado === 'pendiente').length
        }))
      }
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Productos',
      value: stats.totalProductos,
      icon: Package,
      color: 'bg-blue-500',
      link: '/admin/productos'
    },
    {
      title: 'Total Pedidos',
      value: stats.totalPedidos,
      icon: ShoppingCart,
      color: 'bg-green-500',
      link: '/admin/pedidos'
    },
    {
      title: 'Pedidos Pendientes',
      value: stats.pedidosPendientes,
      icon: TrendingUp,
      color: 'bg-orange-500',
      link: '/admin/pedidos?estado=pendiente'
    },
    {
      title: 'Ventas del Mes',
      value: formatPrice(stats.ventasMes),
      icon: DollarSign,
      color: 'bg-purple-500',
      link: '/admin/pedidos'
    }
  ]

  if (loading) {
    return <Loading text="Cargando dashboard..." />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Bienvenido al panel de administración</p>
        </div>
        <Link to="/admin/productos/nuevo">
          <Button icon={<Plus className="h-4 w-4" />}>
            Nuevo Producto
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Link key={index} to={stat.link}>
              <Card hover className="h-full">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Productos Recientes */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Productos Recientes</h2>
            <Link to="/admin/productos">
              <Button variant="ghost" size="sm" icon={<Eye className="h-4 w-4" />}>
                Ver Todos
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {recentProducts.length > 0 ? (
              recentProducts.map(producto => (
                <Link
                  key={producto.id}
                  to={`/admin/productos/${producto.id}/editar`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <img
                    src={producto.imagen_principal || '/placeholder.png'}
                    alt={producto.nombre}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{producto.equipo}</p>
                    <p className="text-sm text-gray-600 truncate">{producto.nombre}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatPrice(producto.precio)}</p>
                    <p className="text-xs text-gray-500">Stock: {producto.stock}</p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No hay productos</p>
            )}
          </div>
        </Card>

        {/* Pedidos Recientes */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Pedidos Recientes</h2>
            <Link to="/admin/pedidos">
              <Button variant="ghost" size="sm" icon={<Eye className="h-4 w-4" />}>
                Ver Todos
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {recentOrders.length > 0 ? (
              recentOrders.map(pedido => (
                <Link
                  key={pedido.id}
                  to={`/admin/pedidos/${pedido.id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="font-medium text-gray-900">Pedido #{pedido.id}</p>
                    <p className="text-sm text-gray-600">{formatDate(pedido.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatPrice(pedido.total)}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      pedido.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                      pedido.estado === 'pagado' ? 'bg-green-100 text-green-800' :
                      pedido.estado === 'cancelado' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {pedido.estado}
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No hay pedidos</p>
            )}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/admin/productos/nuevo">
            <Button variant="outline" fullWidth icon={<Plus className="h-4 w-4" />}>
              Agregar Producto
            </Button>
          </Link>
          <Link to="/admin/productos">
            <Button variant="outline" fullWidth icon={<Package className="h-4 w-4" />}>
              Gestionar Productos
            </Button>
          </Link>
          <Link to="/admin/pedidos">
            <Button variant="outline" fullWidth icon={<ShoppingCart className="h-4 w-4" />}>
              Ver Pedidos
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard