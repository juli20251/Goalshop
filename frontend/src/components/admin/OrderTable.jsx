// src/components/admin/OrderTable.jsx
import { Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice, formatDateTime } from '@utils/formatters'
import Button from '@components/common/Button'

const OrderTable = ({ pedidos }) => {
  if (!pedidos || pedidos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No hay pedidos para mostrar</p>
      </div>
    )
  }

  const getEstadoBadge = (estado) => {
    const badges = {
      pendiente: 'bg-yellow-100 text-yellow-800',
      pagado: 'bg-green-100 text-green-800',
      cancelado: 'bg-red-100 text-red-800',
      enviado: 'bg-blue-100 text-blue-800'
    }
    return badges[estado] || 'bg-gray-100 text-gray-800'
  }

  const getMetodoPagoBadge = (metodo) => {
    return metodo === 'mercadopago' 
      ? 'bg-blue-50 text-blue-700'
      : 'bg-green-50 text-green-700'
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b-2 border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Pedido
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Cliente
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Items
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Total
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Método
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Fecha
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {pedidos.map((pedido) => (
            <tr key={pedido.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">
                  #{pedido.id}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{pedido.nombre || 'N/A'}</div>
                <div className="text-sm text-gray-500">{pedido.email || 'N/A'}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">
                  {pedido.total_items || 0} items
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-semibold text-gray-900">
                  {formatPrice(pedido.total)}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getEstadoBadge(pedido.estado)}`}>
                  {pedido.estado}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded capitalize ${getMetodoPagoBadge(pedido.metodo_pago)}`}>
                  {pedido.metodo_pago === 'mercadopago' ? 'Mercado Pago' : 'WhatsApp'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDateTime(pedido.created_at)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <Link to={`/admin/pedidos/${pedido.id}`}>
                  <Button variant="ghost" size="sm" icon={<Eye className="h-4 w-4" />} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default OrderTable