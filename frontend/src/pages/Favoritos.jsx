// src/pages/Favoritos.jsx
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useFavoritos } from '@context/FavoritosContext';
import { useCarrito } from '@context/CarritoContext';
import { useToast } from '@context/ToastContext';
import Card from '@components/common/Card';
import Button from '@components/common/Button';
import Loading from '@components/common/Loading';
import { formatPrice } from '@utils/formatters';

const Favoritos = () => {
  const { favoritos, loading, removeFavorito } = useFavoritos();
  const { addItem } = useCarrito();
  const { success } = useToast();

  const handleRemove = async (productoId, e) => {
    e.preventDefault();
    e.stopPropagation();
    await removeFavorito(productoId);
  };

  const handleAddToCart = (producto, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const talleDisponible = producto.talles?.find(t => t.stock > 0);
    if (talleDisponible) {
      addItem(producto, talleDisponible.talle, 1);
      success('Producto agregado al carrito');
    } else if (producto.stock > 0) {
      addItem(producto, null, 1);
      success('Producto agregado al carrito');
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  if (favoritos.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
            <Heart className="h-10 w-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            No tienes favoritos aún
          </h1>
          <p className="text-gray-600 mb-8">
            Empieza a agregar productos a tu lista de favoritos para verlos aquí
          </p>
          <Link to="/catalogo">
            <Button>
              Explorar Catálogo
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <Heart className="h-8 w-8 text-red-500 fill-current" />
          Mis Favoritos
        </h1>
        <p className="text-gray-600">
          {favoritos.length} {favoritos.length === 1 ? 'producto' : 'productos'} guardados
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favoritos.map((producto) => {
          // Calcular stock total
          const stockTotal = producto.talles && producto.talles.length > 0
            ? producto.talles.reduce((sum, t) => sum + parseInt(t.stock || 0), 0)
            : parseInt(producto.stock || 0);

          return (
            <Link 
              key={producto.id} 
              to={`/producto/${producto.id}`}
              className="group"
            >
              <Card hover className="p-0 overflow-hidden h-full flex flex-col">
                {/* Imagen */}
                <div className="relative aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={`http://localhost/goalshop/backend/public/${producto.imagen_principal}`}
                    alt={producto.nombre}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = '/images/placeholder.jpg';
                    }}
                  />
                  
                  {/* Botón eliminar */}
                  <button
                    onClick={(e) => handleRemove(producto.id, e)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 hover:text-red-600 transition-colors z-10"
                    title="Quitar de favoritos"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  {/* Badge stock */}
                  {stockTotal <= 0 && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                      Sin Stock
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <p className="text-xs text-gray-500 uppercase mb-1">
                      {producto.liga || 'Sin categoría'}
                    </p>
                    <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors line-clamp-2">
                      {producto.equipo}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {producto.tipo || producto.categoria || 'Camiseta'}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-primary-600">
                        {formatPrice(producto.precio)}
                      </span>
                    </div>

                    {/* Botón agregar al carrito */}
                    <Button
                      fullWidth
                      onClick={(e) => handleAddToCart(producto, e)}
                      disabled={stockTotal <= 0}
                      className="group/btn"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                      {stockTotal > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Favoritos;