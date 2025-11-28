// src/pages/admin/ProductosForm.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import productoService from '@services/productoService'
import { useToast } from '@context/ToastContext'
import { PAISES, LIGAS, CATEGORIAS, TALLES } from '@utils/constants'
import Input from '@components/common/Input'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import Loading from '@components/common/Loading'

const ProductosForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { success, error } = useToast()
  const isEdit = Boolean(id)
  
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  
  const [formData, setFormData] = useState({
    nombre: '',
    equipo: '',
    pais: '',
    liga: '',
    categoria: 'local',
    temporada: '2024/25',
    color_principal: '',
    precio: '',
    stock: '',
    descripcion: '',
    talles: TALLES.map(t => ({ talle: t, stock: 0 }))
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEdit) {
      loadProducto()
    }
  }, [id])

  const loadProducto = async () => {
    try {
      setLoading(true)
      const response = await productoService.getById(id)
      
      if (response.success) {
        const producto = response.data
        setFormData({
          nombre: producto.nombre,
          equipo: producto.equipo,
          pais: producto.pais,
          liga: producto.liga,
          categoria: producto.categoria,
          temporada: producto.temporada,
          color_principal: producto.color_principal,
          precio: producto.precio,
          stock: producto.stock,
          descripcion: producto.descripcion || '',
          talles: producto.talles || TALLES.map(t => ({ talle: t, stock: 0 }))
        })
      }
    } catch (err) {
      error(err.message || 'Error al cargar el producto')
      navigate('/admin/productos')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleTalleChange = (index, stock) => {
    const newTalles = [...formData.talles]
    newTalles[index].stock = parseInt(stock) || 0
    setFormData(prev => ({ ...prev, talles: newTalles }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido'
    if (!formData.equipo.trim()) newErrors.equipo = 'El equipo es requerido'
    if (!formData.pais) newErrors.pais = 'El país es requerido'
    if (!formData.liga) newErrors.liga = 'La liga es requerida'
    if (!formData.temporada.trim()) newErrors.temporada = 'La temporada es requerida'
    if (!formData.color_principal.trim()) newErrors.color_principal = 'El color es requerido'
    if (!formData.precio || formData.precio <= 0) newErrors.precio = 'El precio debe ser mayor a 0'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) {
      error('Por favor completa todos los campos requeridos')
      return
    }

    try {
      setSaving(true)
      
      const data = {
        ...formData,
        precio: parseFloat(formData.precio),
        stock: formData.talles.reduce((sum, t) => sum + t.stock, 0)
      }

      let response
      if (isEdit) {
        response = await productoService.update(id, data)
      } else {
        response = await productoService.create(data)
      }

      if (response.success) {
        success(isEdit ? 'Producto actualizado correctamente' : 'Producto creado correctamente')
        navigate('/admin/productos')
      }
    } catch (err) {
      error(err.message || 'Error al guardar el producto')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <Loading fullScreen text="Cargando producto..." />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link 
            to="/admin/productos"
            className="inline-flex items-center text-sm text-gray-600 hover:text-primary-600 mb-2"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver a Productos
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? 'Editar Producto' : 'Nuevo Producto'}
          </h1>
        </div>
        <Button
          onClick={handleSubmit}
          loading={saving}
          icon={<Save className="h-4 w-4" />}
        >
          {isEdit ? 'Actualizar' : 'Crear'}
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información Básica */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Información Básica</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nombre del Producto"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              error={errors.nombre}
              placeholder="Ej: Camiseta Titular 2024/25"
              required
              fullWidth
            />
            <Input
              label="Equipo"
              name="equipo"
              value={formData.equipo}
              onChange={handleChange}
              error={errors.equipo}
              placeholder="Ej: Boca Juniors"
              required
              fullWidth
            />
            
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                País <span className="text-red-500">*</span>
              </label>
              <select
                name="pais"
                value={formData.pais}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Seleccionar país</option>
                {PAISES.map(pais => (
                  <option key={pais} value={pais}>{pais}</option>
                ))}
              </select>
              {errors.pais && <p className="text-sm text-red-600">{errors.pais}</p>}
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Liga <span className="text-red-500">*</span>
              </label>
              <select
                name="liga"
                value={formData.liga}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Seleccionar liga</option>
                {LIGAS.map(liga => (
                  <option key={liga} value={liga}>{liga}</option>
                ))}
              </select>
              {errors.liga && <p className="text-sm text-red-600">{errors.liga}</p>}
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Categoría <span className="text-red-500">*</span>
              </label>
              <select
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                {CATEGORIAS.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>

            <Input
              label="Temporada"
              name="temporada"
              value={formData.temporada}
              onChange={handleChange}
              error={errors.temporada}
              placeholder="Ej: 2024/25"
              required
              fullWidth
            />

            <Input
              label="Color Principal"
              name="color_principal"
              value={formData.color_principal}
              onChange={handleChange}
              error={errors.color_principal}
              placeholder="Ej: azul, rojo+blanco"
              required
              fullWidth
            />

            <Input
              label="Precio"
              name="precio"
              type="number"
              step="0.01"
              value={formData.precio}
              onChange={handleChange}
              error={errors.precio}
              placeholder="0.00"
              required
              fullWidth
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Descripción del producto..."
            />
          </div>
        </Card>

        {/* Stock por Talle */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Stock por Talle</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {formData.talles.map((talle, index) => (
              <Input
                key={talle.talle}
                label={`Talle ${talle.talle}`}
                type="number"
                min="0"
                value={talle.stock}
                onChange={(e) => handleTalleChange(index, e.target.value)}
                fullWidth
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-4">
            Stock total: <strong>{formData.talles.reduce((sum, t) => sum + t.stock, 0)} unidades</strong>
          </p>
        </Card>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <Link to="/admin/productos">
            <Button variant="outline">
              Cancelar
            </Button>
          </Link>
          <Button
            type="submit"
            loading={saving}
            icon={<Save className="h-4 w-4" />}
          >
            {isEdit ? 'Actualizar Producto' : 'Crear Producto'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default ProductosForm