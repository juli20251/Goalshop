// src/contexts/CarritoContext.jsx
import { createContext, useContext, useState, useEffect } from 'react'

const CarritoContext = createContext()

export const CarritoProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('carrito')
    return savedItems ? JSON.parse(savedItems) : []
  })

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(items))
  }, [items])

  const addItem = (producto, talle, cantidad = 1) => {
    console.log('🛒 Agregando al carrito:', { producto, talle, cantidad })
    
    // Obtener stock disponible
    const stockDisponible = talle 
      ? producto.talles?.find(t => t.talle === talle)?.stock || producto.stock || 0
      : producto.stock || 0
    
    setItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.producto.id === producto.id && item.talle === talle
      )

      if (existingItem) {
        // Verificar que no exceda el stock
        const nuevaCantidad = existingItem.cantidad + cantidad
        if (nuevaCantidad > stockDisponible) {
          console.warn('⚠️ Stock insuficiente')
          return prevItems
        }
        
        return prevItems.map(item =>
          item.producto.id === producto.id && item.talle === talle
            ? { ...item, cantidad: nuevaCantidad }
            : item
        )
      }

      // Verificar stock al agregar nuevo item
      if (cantidad > stockDisponible) {
        console.warn('⚠️ Stock insuficiente')
        return prevItems
      }

      // Asegurarse de que el producto tenga imagen_principal y talles
      const productoConImagen = {
        ...producto,
        imagen_principal: producto.imagen_principal || null,
        talles: producto.talles || []
      }

      return [...prevItems, { producto: productoConImagen, talle, cantidad }]
    })
  }

  const removeItem = (productoId, talle) => {
    setItems(prevItems =>
      prevItems.filter(
        item => !(item.producto.id === productoId && item.talle === talle)
      )
    )
  }

  const updateQuantity = (productoId, talle, cantidad) => {
    if (cantidad <= 0) {
      removeItem(productoId, talle)
      return
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.producto.id === productoId && item.talle === talle
          ? { ...item, cantidad }
          : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const getTotal = () => {
    return items.reduce((total, item) => {
      const precio = parseFloat(item.producto.precio) || 0
      const cantidad = parseInt(item.cantidad) || 0
      return total + (precio * cantidad)
    }, 0)
  }

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.cantidad, 0)
  }

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount
  }

  return (
    <CarritoContext.Provider value={value}>
      {children}
    </CarritoContext.Provider>
  )
}

export const useCarrito = () => {
  const context = useContext(CarritoContext)
  if (!context) {
    throw new Error('useCarrito debe usarse dentro de CarritoProvider')
  }
  return context
}