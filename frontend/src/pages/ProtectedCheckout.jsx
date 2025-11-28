// Agrega este componente wrapper para proteger el checkout
// src/components/ProtectedCheckout.jsx

import { Navigate, useLocation } from 'react-router-dom'

const ProtectedCheckout = ({ children }) => {
  const location = useLocation()
  const user = localStorage.getItem('user')

  if (!user) {
    // Redirige al login y guarda la ubicación actual
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return children
}

export default ProtectedCheckout