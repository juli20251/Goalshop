// src/utils/constants.js

// 🔧 URL del API Backend
export const API_URL = 'http://localhost/goalshop/backend/public/api';

// URL base para imágenes
export const BACKEND_URL = 'http://localhost/goalshop/backend/public'

// WhatsApp
export const WHATSAPP_NUMBER = '5491164631719'

// Configuración de paginación
export const DEFAULT_PAGE_SIZE = 20

// Estados de pedido
export const ESTADOS_PEDIDO = {
  PENDIENTE: 'pendiente',
  PAGADO: 'pagado',
  ENVIADO: 'enviado',
  CANCELADO: 'cancelado'
}

// Métodos de pago
export const METODOS_PAGO = {
  MERCADOPAGO: 'mercadopago',
  WHATSAPP: 'whatsapp'
}

// Talles disponibles
export const TALLES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

// Categorías
export const CATEGORIAS = [
  { value: 'local', label: 'Local' },
  { value: 'visitante', label: 'Visitante' },
  { value: 'tercera', label: 'Tercera' }
]
// Colores principales
export const COLORES = [
  'rojo',
  'azul',
  'amarillo',
  'verde',
  'blanco',
  'negro',
  'naranja',
  'violeta',
  'celeste',
  'rosa'
]

// Países
export const PAISES = [
  'Argentina',
  'España',
  'Inglaterra',
  'Italia',
  'Alemania',
  'Francia',
  'Brasil',
  'Otro'
]

// Ligas
export const LIGAS = [
  'Liga Profesional',
  'Premier League',
  'LaLiga',
  'Serie A',
  'Bundesliga',
  'Ligue 1',
  'Brasileirão',
  'Selecciones',
  'Otra'
]



// Opciones de ordenamiento
export const ORDEN_OPTIONS = [
  { value: 'created_at_desc', label: 'Más recientes' },
  { value: 'created_at_asc', label: 'Más antiguos' },
  { value: 'precio_asc', label: 'Menor precio' },
  { value: 'precio_desc', label: 'Mayor precio' },
  { value: 'nombre_asc', label: 'A-Z' }
]

// 🔧 Helper para construir URLs de imágenes
export const getImageUrl = (imagePath) => {
  if (!imagePath) return '/placeholder.png'
  
  // Si ya es URL completa
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath
  }
  
  // Si empieza con uploads/
  if (imagePath.startsWith('uploads/')) {
    return `${BACKEND_URL}/${imagePath}`
  }
  
  // Por defecto, agregar el prefijo del backend
  return `${BACKEND_URL}/${imagePath}`
}

// 🔧 Helper para debug
export const debugLog = (message, data) => {
  if (import.meta.env.DEV) {
    console.log(`🔍 [DEBUG] ${message}`, data)
  }
}