// src/pages/NotFound.jsx
import { Link } from 'react-router-dom'
import { Home, Search } from 'lucide-react'
import Button from '@components/common/Button'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600">404</h1>
          <div className="mt-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Página no encontrada
            </h2>
            <p className="text-gray-600">
              Lo sentimos, no pudimos encontrar la página que estás buscando.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button icon={<Home className="h-4 w-4" />}>
              Volver al Inicio
            </Button>
          </Link>
          <Link to="/catalogo">
            <Button variant="outline" icon={<Search className="h-4 w-4" />}>
              Explorar Catálogo
            </Button>
          </Link>
        </div>

        <div className="mt-12">
          <p className="text-sm text-gray-500">
            ¿Necesitas ayuda?{' '}
            <a href="mailto:info@goalshop.com" className="text-primary-600 hover:text-primary-700 font-medium">
              Contáctanos
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default NotFound