// src/components/productos/ProductCard.jsx
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import Button from '@components/common/Button';
import Card from '@components/common/Card';
import FavoriteButton from '@components/FavoriteButton';
import { formatPrice } from '@utils/formatters';

const ProductCard = ({ producto, onAddToCart }) => {
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(producto);
    }
  };

  const stockTotal = producto.talles 
    ? producto.talles.reduce((sum, t) => sum + parseInt(t.stock || 0), 0)
    : producto.stock || 0;

  // Construir URL de imagen correcta
  const getImageUrl = () => {
    if (producto.imagen_principal) {
      // Si ya tiene la URL completa
      if (producto.imagen_principal.startsWith('http')) {
        return producto.imagen_principal;
      }
      // Si es una ruta relativa desde backend
      return `http://localhost/goalshop/backend/public/${producto.imagen_principal}`;
    }
    // Fallback
    return `/images/productos/${producto.id}.jpg`;
  };

  return (
    <Link to={`/producto/${producto.id}`} className="group block">
      <Card hover className="h-full flex flex-col p-0 overflow-hidden">
        {/* Imagen del producto */}
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          <img
            src={getImageUrl()}
            alt={producto.nombre || producto.equipo}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/placeholder.jpg';
            }}
          />
          
          {/* Botón de favoritos - Esquina superior derecha */}
          <div className="absolute top-3 right-3 z-10">
            <FavoriteButton productoId={producto.id} />
          </div>

          {/* Badge de stock */}
          {stockTotal <= 0 && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
              Sin Stock
            </div>
          )}
          
          {/* Badge de nuevo/oferta */}
          {producto.es_nuevo && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
              Nuevo
            </div>
          )}
        </div>

        {/* Información del producto */}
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
              {stockTotal > 0 && stockTotal <= 5 && (
                <span className="text-xs text-orange-600 font-medium">
                  ¡Últimas {stockTotal}!
                </span>
              )}
            </div>

            {/* Botón agregar al carrito */}
            <Button
              fullWidth
              onClick={handleAddToCart}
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
};

export default ProductCard;