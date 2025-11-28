// src/components/layout/PublicLayout.jsx
import { Outlet } from 'react-router-dom'
import Header from '@components/layout/Header'  // ← CAMBIO AQUÍ
import Footer from '@components/common/Footer'

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  )
}

export default PublicLayout