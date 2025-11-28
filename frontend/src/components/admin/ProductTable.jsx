// src/components/admin/ProductTable.jsx
import { Edit, Trash2, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice, formatDate } from '@utils/formatters'
import Button from '@components/common/Button'

const ProductTable = ({ productos, onDelete }) => {
  if (!productos || productos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No hay productos para mostrar</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b-2 border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Producto
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Liga
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Categoría
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Precio
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Stock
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
          {productos.map((producto) => (
            <tr key={producto.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <img
                    src={producto.imagen_principal || '/placeholder.png'}
                    alt={producto.nombre}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      {producto.equipo}
                    </div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">
                      {producto.nombre}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{producto.liga}</div>
                <div className="text-sm text-gray-500">{producto.pais}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800 capitalize">
                  {producto.categoria}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-semibold text-gray-900">
                  {formatPrice(producto.precio)}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  producto.stock === 0 ? 'bg-red-100 text-red-800' :
                  producto.stock <= 5 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {producto.stock} unidades
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(producto.created_at)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex items-center justify-end gap-2">
                  <Link to={`/producto/${producto.id}`} target="_blank">
                    <Button variant="ghost" size="sm" icon={<Eye className="h-4 w-4" />} />
                  </Link>
                  <Link to={`/admin/productos/${producto.id}/editar`}>
                    <Button variant="ghost" size="sm" icon={<Edit className="h-4 w-4" />} />
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(producto)}
                    icon={<Trash2 className="h-4 w-4 text-red-600" />}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable