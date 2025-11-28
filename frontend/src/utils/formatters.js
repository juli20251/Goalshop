// src/utils/formatters.js

/**
 * Formatear precio en pesos argentinos
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)
}

/**
 * Formatear stock con color
 */
export const formatStock = (stock) => {
  if (stock === 0) {
    return { label: 'Sin stock', color: 'red' }
  }
  if (stock <= 5) {
    return { label: 'Pocas unidades', color: 'orange' }
  }
  return { label: 'Disponible', color: 'green' }
}

/**
 * Convertir objeto a query string
 */
export const objectToQueryString = (obj) => {
  const params = new URLSearchParams()
  
  Object.entries(obj).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      params.append(key, value)
    }
  })
  
  const queryString = params.toString()
  return queryString ? `?${queryString}` : ''
}

/**
 * Generar ID único
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Formatear fecha
 */
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date(date))
}

/**
 * Formatear fecha y hora
 */
export const formatDateTime = (date) => {
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date))
}

/**
 * Truncar texto
 */
export const truncate = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text
  return text.substr(0, maxLength) + '...'
}

/**
 * Capitalizar primera letra
 */
export const capitalize = (text) => {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

/**
 * Slug-ify texto
 */
export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}