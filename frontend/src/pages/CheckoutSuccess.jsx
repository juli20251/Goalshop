// src/pages/CheckoutSuccess.jsx
import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle, Package, Mail, Home, ShoppingBag } from 'lucide-react'

const CheckoutSuccess = () => {
  const [searchParams] = useSearchParams()
  const pedidoId = searchParams.get('pedido_id')

  useEffect(() => {
    document.title = '¡Compra Exitosa! - GoalShop'
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Icono de éxito animado */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-bounce">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
              ¡Pago Exitoso!
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Tu pedido ha sido confirmado
            </p>
            {pedidoId && (
              <p className="text-gray-500">
                Número de pedido: <span className="font-mono font-bold text-primary-600">#{pedidoId}</span>
              </p>
            )}
          </div>

          {/* Card con información */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Confirmación enviada</h3>
                  <p className="text-sm text-gray-600">
                    Revisa tu email para ver los detalles completos de tu pedido
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Preparando envío</h3>
                  <p className="text-sm text-gray-600">
                    Te notificaremos cuando tu pedido sea despachado
                  </p>
                </div>
              </div>
            </div>

            {/* Pasos siguientes */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">¿Qué sigue ahora?</h3>
              <ol className="space-y-3">
                <li className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-7 h-7 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-sm">
                    1
                  </span>
                  <span className="text-gray-700 pt-1">
                    Recibirás un email de confirmación con todos los detalles
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-7 h-7 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-sm">
                    2
                  </span>
                  <span className="text-gray-700 pt-1">
                    Prepararemos tu pedido con mucho cuidado
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-7 h-7 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-sm">
                    3
                  </span>
                  <span className="text-gray-700 pt-1">
                    Te notificaremos cuando tu pedido esté en camino
                  </span>
                </li>
              </ol>
            </div>
          </div>

          {/* Botones */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/" className="flex-1">
              <button className="w-full bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <Home className="w-5 h-5" />
                Volver al Inicio
              </button>
            </Link>
            <Link to="/catalogo" className="flex-1">
              <button className="w-full bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Seguir Comprando
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutSuccess