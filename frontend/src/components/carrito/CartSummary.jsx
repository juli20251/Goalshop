// src/components/carrito/CartSummary.jsx
import { useNavigate } from 'react-router-dom'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import { formatPrice } from '@utils/formatters'
import Button from '@components/common/Button'
import Card from '@components/common/Card'

const CartSummary = ({ items, total, onCheckout }) => {
  const navigate = useNavigate()
  const itemCount = items.reduce((sum, item) => sum + item.cantidad, 0)
  
  // Calcular envío (gratis si es mayor a $50000, sino $5000)
  const envio = total >= 50000 ? 0 : 5000
  const totalConEnvio = total + envio
  const faltaParaEnvioGratis = 50000 - total

  const handleCheckout = () => {
    if (onCheckout) {
      onCheckout()
    } else {
      navigate('/checkout')
    }
  }

  return (
    <Card className="sticky top-24">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-2 pb-4 border-b">
          <ShoppingBag className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Resumen del Pedido
          </h2>
        </div>

        {/* Items Count */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Productos ({itemCount})</span>
          <span className="font-medium text-gray-900">{formatPrice(total)}</span>
        </div>

        {/* Envío */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Envío</span>
          <span className={`font-medium ${envio === 0 ? 'text-green-600' : 'text-gray-900'}`}>
            {envio === 0 ? 'Gratis' : formatPrice(envio)}
          </span>
        </div>

        {/* Progress hacia envío gratis */}
        {faltaParaEnvioGratis > 0 && (
          <div className="p-3 bg-primary-50 rounded-lg">
            <p className="text-xs text-primary-800">
              ¡Te faltan <strong>{formatPrice(faltaParaEnvioGratis)}</strong> para envío gratis!
            </p>
            <div className="mt-2 h-2 bg-primary-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-600 transition-all"
                style={{ width: `${Math.min((total / 50000) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Total */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-primary-600">
              {formatPrice(totalConEnvio)}
            </span>
          </div>

          <Button
            onClick={handleCheckout}
            fullWidth
            size="lg"
            icon={<ArrowRight className="ml-2 h-5 w-5" />}
          >
            Continuar con la Compra
          </Button>
        </div>

        {/* Métodos de pago */}
        <div className="pt-4 border-t">
          <p className="text-xs text-gray-500 mb-2">Aceptamos:</p>
          <div className="flex items-center gap-2">
            <div className="px-2 py-1 bg-gray-100 rounded text-xs font-semibold">
              VISA
            </div>
            <div className="px-2 py-1 bg-gray-100 rounded text-xs font-semibold">
              Mastercard
            </div>
            <div className="px-2 py-1 bg-blue-50 rounded text-xs font-semibold text-blue-600">
              Mercado Pago
            </div>
          </div>
        </div>

        {/* Seguridad */}
        <div className="pt-4 border-t space-y-2 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-green-600 text-xs">✓</span>
            </div>
            <span>Compra 100% segura</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-green-600 text-xs">✓</span>
            </div>
            <span>30 días para cambios</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-green-600 text-xs">✓</span>
            </div>
            <span>Garantía oficial</span>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default CartSummary
