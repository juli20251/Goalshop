// src/components/layout/Header.jsx
// VERSIÓN 2.0 - LIMPIA
import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart, Heart, User, Menu, X } from 'lucide-react'
import { useCarrito } from '@context/CarritoContext'
import { useFavoritos } from '@context/FavoritosContext'
import { useAuth } from '@context/AuthContext'
import { useState } from 'react'

const Header = () => {
  const carrito = useCarrito()
  const { favoritos } = useFavoritos()
  const { isAuthenticated, user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const totalItems = carrito.getItemCount()
  const totalFavoritos = favoritos.length

  console.log('✅ HEADER VERSIÓN CORRECTA CARGADA') // ← AQUÍ

  const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/catalogo', label: 'Catálogo' }, ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <span className="text-xl font-bold text-gray-900">GoalShop</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              if (link.authRequired && !isAuthenticated) return null;
              const Icon = link.icon;
              
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative flex items-center gap-2 font-medium transition-colors ${
                      isActive ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
                    }`
                  }
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {link.label}
                  {link.badge > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {link.badge > 9 ? '9+' : link.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Carrito */}
            <Link
              to="/carrito"
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* Usuario */}
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center gap-2 p-2 text-gray-600 hover:text-primary-600 transition-colors">
                  <User className="h-6 w-6" />
                  <span className="text-sm font-medium">{user?.email?.split('@')[0]}</span>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all">
                  <Link to="/favoritos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Mis Favoritos
                  </Link>
                  <Link to="/pedidos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Mis Pedidos
                  </Link>
                  <hr className="my-2" />
                  {user?.rol === 'admin' && (
                    <>
                      <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Panel Admin
                      </Link>
                      <hr className="my-2" />
                    </>
                  )}
                  <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                Iniciar Sesión
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-gray-600 hover:text-primary-600">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                if (link.authRequired && !isAuthenticated) return null;
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                        isActive ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'
                      }`
                    }
                  >
                    <span className="flex items-center gap-2 font-medium">
                      {Icon && <Icon className="h-5 w-5" />}
                      {link.label}
                    </span>
                    {link.badge > 0 && (
                      <span className="bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                        {link.badge > 9 ? '9+' : link.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}

              <div className="border-t pt-2 mt-2">
                <Link to="/carrito" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span className="flex items-center gap-2 font-medium">
                    <ShoppingCart className="h-5 w-5" />
                    Carrito
                  </span>
                  {totalItems > 0 && (
                    <span className="bg-primary-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                      {totalItems > 9 ? '9+' : totalItems}
                    </span>
                  )}
                </Link>

                {isAuthenticated ? (
                  <button 
                    onClick={() => { 
                      logout(); 
                      setMobileMenuOpen(false); 
                    }} 
                    className="w-full text-left px-4 py-3 text-red-600 hover:bg-gray-50 rounded-lg font-medium"
                  >
                    Cerrar Sesión
                  </button>
                ) : (
                  <Link 
                    to="/login" 
                    onClick={() => setMobileMenuOpen(false)} 
                    className="block px-4 py-3 bg-primary-600 text-white text-center rounded-lg hover:bg-primary-700 font-medium mt-2"
                  >
                    Iniciar Sesión
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
 )
}

export default Header