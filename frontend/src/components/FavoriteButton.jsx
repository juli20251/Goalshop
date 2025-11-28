// src/components/FavoriteButton.jsx
import { Heart } from 'lucide-react';
import { useFavoritos } from '@context/FavoritosContext';
import { useAuth } from '@context/AuthContext';
import { useState } from 'react';

const FavoriteButton = ({ productoId, className = '' }) => {
  const { isFavorite, toggleFavorito } = useFavoritos();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const esFavorito = isFavorite(productoId);

  const handleClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      return;
    }
    
    setLoading(true);
    try {
      await toggleFavorito(productoId);
    } catch (error) {
      console.error('❌ Error en toggle:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null; // No mostrar el botón si no está autenticado
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`
        p-2 rounded-full transition-all duration-200 
        ${loading ? 'opacity-50 cursor-wait' : ''}
        ${esFavorito 
          ? 'bg-red-100 text-red-600 hover:bg-red-200' 
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-red-500'
        }
        ${className}
      `}
      aria-label={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      title={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
    >
      <Heart 
        className={`h-5 w-5 ${esFavorito ? 'fill-current' : ''} ${loading ? 'animate-pulse' : ''}`}
      />
    </button>
  );
};

export default FavoriteButton;