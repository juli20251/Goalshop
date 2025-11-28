// src/components/productos/ProductFilters.jsx
import { useState } from 'react'
import { Filter, ChevronDown, ChevronUp } from 'lucide-react'
import { PAISES, LIGAS, CATEGORIAS, COLORES, ORDEN_OPTIONS } from '@utils/constants'
import Button from '@components/common/Button'
import Input from '@components/common/Input'

const ProductFilters = ({ filters, onFilterChange, onReset }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState({
    pais: true,
    liga: true,
    categoria: true,
    color: true,
    precio: true
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleChange = (key, value) => {
    onFilterChange({ [key]: value })
  }

  const hasActiveFilters = () => {
    return filters.pais || filters.liga || filters.categoria || 
           filters.color || filters.precioMin || filters.precioMax
  }

  const FilterSection = ({ title, section, children }) => (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => toggleSection(section)}
        className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
      >
        <span>{title}</span>
        {expandedSections[section] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {expandedSections[section] && children}
    </div>
  )

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant="outline"
          fullWidth
          icon={<Filter className="h-4 w-4" />}
        >
          Filtros {hasActiveFilters() && '•'}
        </Button>
      </div>

      {/* Filters Panel */}
      <div className={`lg:block ${isOpen ? 'block' : 'hidden'} lg:sticky lg:top-20`}>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filtros
            </h3>
            {hasActiveFilters() && (
              <button
                onClick={onReset}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Limpiar
              </button>
            )}
          </div>

          <div className="space-y-6">
            {/* Búsqueda */}
            <div>
              <Input
                type="text"
                placeholder="Buscar..."
                value={filters.query || ''}
                onChange={(e) => handleChange('query', e.target.value)}
                fullWidth
              />
            </div>

            {/* Orden */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ordenar por
              </label>
              <select
                value={filters.orden || 'created_at_desc'}
                onChange={(e) => handleChange('orden', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {ORDEN_OPTIONS.map((option, idx) => (
                  <option key={option.value || idx} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* País */}
            <FilterSection title="País" section="pais">
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {PAISES.map((pais, idx) => (
                  <label key={pais || idx} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="pais"
                      value={pais}
                      checked={filters.pais === pais}
                      onChange={(e) => handleChange('pais', e.target.value)}
                      className="mr-2 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{pais}</span>
                  </label>
                ))}
                {filters.pais && (
                  <button
                    onClick={() => handleChange('pais', '')}
                    className="text-xs text-primary-600 hover:text-primary-700"
                  >
                    Limpiar selección
                  </button>
                )}
              </div>
            </FilterSection>

            {/* Liga */}
            <FilterSection title="Liga" section="liga">
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {LIGAS.map((liga, idx) => (
                  <label key={liga || idx} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="liga"
                      value={liga}
                      checked={filters.liga === liga}
                      onChange={(e) => handleChange('liga', e.target.value)}
                      className="mr-2 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{liga}</span>
                  </label>
                ))}
                {filters.liga && (
                  <button
                    onClick={() => handleChange('liga', '')}
                    className="text-xs text-primary-600 hover:text-primary-700"
                  >
                    Limpiar selección
                  </button>
                )}
              </div>
            </FilterSection>

            {/* Categoría */}
            <FilterSection title="Categoría" section="categoria">
              <div className="space-y-2">
                {CATEGORIAS.map((cat, idx) => (
                  <label key={cat.value || idx} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="categoria"
                      value={cat.value}
                      checked={filters.categoria === cat.value}
                      onChange={(e) => handleChange('categoria', e.target.value)}
                      className="mr-2 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{cat.label}</span>
                  </label>
                ))}
                {filters.categoria && (
                  <button
                    onClick={() => handleChange('categoria', '')}
                    className="text-xs text-primary-600 hover:text-primary-700"
                  >
                    Limpiar selección
                  </button>
                )}
              </div>
            </FilterSection>

            {/* Color */}
            <FilterSection title="Color" section="color">
              <div className="grid grid-cols-2 gap-2">
                {COLORES.map((color, idx) => (
                  <label key={color || idx} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.color?.includes(color)}
                      onChange={(e) => {
                        const currentColors = filters.color?.split(',').filter(Boolean) || []
                        const newColors = e.target.checked
                          ? [...currentColors, color]
                          : currentColors.filter(c => c !== color)
                        handleChange('color', newColors.join(','))
                      }}
                      className="mr-2 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">{color}</span>
                  </label>
                ))}
              </div>
            </FilterSection>

            {/* Rango de Precio */}
            <FilterSection title="Precio" section="precio">
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Precio mínimo"
                  value={filters.precioMin || ''}
                  onChange={(e) => handleChange('precioMin', e.target.value)}
                  fullWidth
                />
                <Input
                  type="number"
                  placeholder="Precio máximo"
                  value={filters.precioMax || ''}
                  onChange={(e) => handleChange('precioMax', e.target.value)}
                  fullWidth
                />
              </div>
            </FilterSection>
          </div>

          {/* Apply Button - Mobile */}
          <div className="lg:hidden mt-6">
            <Button
              onClick={() => setIsOpen(false)}
              fullWidth
            >
              Aplicar Filtros
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default ProductFilters
