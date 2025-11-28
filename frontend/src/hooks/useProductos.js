// src/hooks/useProductos.js
import { useState, useEffect } from 'react'
import productoService from '@services/productoService'

export const useProductos = (initialFilters = {}) => {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    pages: 1
  })
  const [filters, setFilters] = useState(initialFilters)

  useEffect(() => {
    fetchProductos()
  }, [filters])

  const fetchProductos = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await productoService.getAll(filters)
      
      if (response.success) {
        setProductos(response.data.productos)
        setPagination({
          total: response.data.total,
          page: response.data.page,
          limit: response.data.limit,
          pages: response.data.pages
        })
      }
    } catch (err) {
      setError(err.message || 'Error al cargar productos')
      console.error('Error fetching productos:', err)
    } finally {
      setLoading(false)
    }
  }

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 }))
  }

  const changePage = (page) => {
    setFilters(prev => ({ ...prev, page }))
  }

  const resetFilters = () => {
    setFilters(initialFilters)
  }

  const refresh = () => {
    fetchProductos()
  }

  return {
    productos,
    loading,
    error,
    pagination,
    filters,
    updateFilters,
    changePage,
    resetFilters,
    refresh
  }
}

export default useProductos