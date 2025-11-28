// src/contexts/FavoritosContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import favoritoService from '@services/favoritoService';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const FavoritosContext = createContext();

export const FavoritosProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const { success, error: showError } = useToast();
  const [favoritos, setFavoritos] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar favoritos del usuario
  const loadFavoritos = async () => {
    if (!isAuthenticated || !user) {
      setFavoritos([]);
      return;
    }

    try {
      setLoading(true);
      const res = await favoritoService.getAll();
      
      if (res.success) {
        setFavoritos(res.data || []);
      }
    } catch (err) {
      console.error('❌ Error loading favoritos:', err);
      setFavoritos([]);
    } finally {
      setLoading(false);
    }
  };

  // Verificar si un producto está en favoritos (memoizado)
  const isFavorite = useCallback((productoId) => {
    return favoritos.some(f => f.id === parseInt(productoId));
  }, [favoritos]);

  // Agregar a favoritos
  const addFavorito = async (productoId) => {
    if (!isAuthenticated) {
      showError('Debes iniciar sesión para agregar favoritos');
      return false;
    }

    try {
      const res = await favoritoService.add(productoId);
      
      if (res.success) {
        await loadFavoritos();
        success('Agregado a favoritos');
        return true;
      }
      return false;
    } catch (err) {
      console.error('❌ Error adding favorito:', err);
      
      if (err.status === 409) {
        showError('Ya está en favoritos');
      } else if (err.status === 401) {
        showError('Tu sesión ha expirado. Inicia sesión nuevamente');
      } else {
        showError(err.message || 'Error al agregar favorito');
      }
      return false;
    }
  };

  // Eliminar de favoritos
  const removeFavorito = async (productoId) => {
    if (!isAuthenticated) {
      return false;
    }

    try {
      const res = await favoritoService.remove(productoId);
      
      if (res.success) {
        await loadFavoritos();
        success('Eliminado de favoritos');
        return true;
      }
      return false;
    } catch (err) {
      console.error('❌ Error removing favorito:', err);
      
      if (err.status === 401) {
        showError('Tu sesión ha expirado. Inicia sesión nuevamente');
      } else {
        showError(err.message || 'Error al eliminar favorito');
      }
      return false;
    }
  };

  // Toggle: agregar o quitar favorito
  const toggleFavorito = async (productoId) => {
    if (!isAuthenticated) {
      showError('Debes iniciar sesión para agregar favoritos');
      return false;
    }

    const isFav = isFavorite(productoId);
    
    if (isFav) {
      return await removeFavorito(productoId);
    } else {
      return await addFavorito(productoId);
    }
  };

  // Cargar favoritos cuando el usuario inicia sesión
  useEffect(() => {
    loadFavoritos();
  }, [isAuthenticated, user?.id]);

  const value = {
    favoritos,
    loading,
    isFavorite,
    addFavorito,
    removeFavorito,
    toggleFavorito,
    loadFavoritos
  };

  return (
    <FavoritosContext.Provider value={value}>
      {children}
    </FavoritosContext.Provider>
  );
};

export const useFavoritos = () => {
  const context = useContext(FavoritosContext);
  if (!context) {
    throw new Error('useFavoritos debe usarse dentro de FavoritosProvider');
  }
  return context;
};