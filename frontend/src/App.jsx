import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@context/AuthContext';
import { FavoritosProvider } from '@context/FavoritosContext';

// Layouts
import PublicLayout from '@components/layout/PublicLayout';
import AdminLayout from '@components/layout/AdminLayout';

// Páginas públicas
import Home from '@pages/Home';
import Catalogo from '@pages/Catalogo';
import Producto from '@pages/Producto';
import Carrito from '@pages/Carrito';
import Checkout from '@pages/Checkout';
import PagoFicticio from './pages/PagoFicticio';
import CheckoutSuccess from './pages/CheckoutSuccess';
import CheckoutFailure from './pages/CheckoutFailure';
import Login from './components/login.jsx';
import RegisterPage from '@pages/Register/Register';
import Favoritos from '@pages/Favoritos';
import NotFound from './pages/NotFound';
import MisPedidos from '@pages/MisPedidos';

// Páginas admin
import AdminLogin from '@pages/admin/Login';
import Dashboard from '@pages/admin/Dashboard';
import ProductosList from '@pages/admin/ProductosList';
import ProductosForm from '@pages/admin/ProductosForm';
import PedidosList from '@pages/admin/PedidosList';
import PedidoDetalle from '@pages/admin/PedidoDetalle';

// Componentes
import Toast from '@components/common/Toast';
import Loading from '@components/common/Loading';

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Loading fullScreen />;

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return children;
};

function App() {
  return (
    <AuthProvider>
      <FavoritosProvider>
        <Routes>
          {/* Rutas públicas */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/pago-ficticio/:pedidoId" element={<PagoFicticio />} />
            <Route path="/checkout-success" element={<CheckoutSuccess />} />
            <Route path="/checkout/failure" element={<CheckoutFailure />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/favoritos" element={<Favoritos />} />
            <Route path="/pedidos" element={<MisPedidos />} />  {/* ⬅️ AGREGAR ESTA LÍNEA */}
            <Route path="/mis-pedidos" element={<Navigate to="/pedidos" replace />} />
          </Route>
          {/* Login de admin (sin layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Rutas de admin protegidas */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="productos" element={<ProductosList />} />
            <Route path="productos/nuevo" element={<ProductosForm />} />
            <Route path="productos/:id/editar" element={<ProductosForm />} />
            <Route path="pedidos" element={<PedidosList />} />
            <Route path="pedidos/:id" element={<PedidoDetalle />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Toast notifications */}
        <Toast />
      </FavoritosProvider>
    </AuthProvider>
  );
}

export default App;
