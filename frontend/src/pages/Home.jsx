// src/pages/Home.jsx
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ArrowRight, Shirt, Globe, Award, TrendingUp, Heart, Shield, Truck, CreditCard, Star } from 'lucide-react'
import productoService from '@services/productoService'
import ProductGrid from '@components/productos/ProductGrid'
import Button from '@components/common/Button'
import { useCarrito } from '@context/CarritoContext'
import { useToast } from '@context/ToastContext'
import { useFavoritos } from '@context/FavoritosContext'
import Card from '@components/common/Card'
import { formatPrice } from '@utils/formatters'

const Home = () => {
  const [destacados, setDestacados] = useState([])
  const [ofertas, setOfertas] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingOfertas, setLoadingOfertas] = useState(true)
  const { addItem } = useCarrito()
  const { success } = useToast()
  const { favoritos } = useFavoritos()

  useEffect(() => {
    loadDestacados()
    loadOfertas()
    cargarCamisetaHero()
  }, [])

  const loadOfertas = async () => {
    try {
      setLoadingOfertas(true)
      const response = await productoService.getAll({ 
        limit: 4,
        orden: 'precio_asc' // Los más baratos como "ofertas"
      })
      if (response.success) {
        setOfertas(response.data.productos)
      }
    } catch (error) {
      console.error('Error loading ofertas:', error)
    } finally {
      setLoadingOfertas(false)
    }
  }

  const cargarCamisetaHero = async () => {
    try {
      const response = await productoService.getAll({ limit: 1 })
      if (response.success && response.data.productos.length > 0) {
        setCamisetaHero(response.data.productos[0])
      }
    } catch (error) {
      console.error('Error cargando camiseta hero:', error)
    }
  }

  const loadDestacados = async () => {
    try {
      const response = await productoService.getAll({ 
        limit: 8,
        orden: 'created_at_desc'
      })
      if (response.success) {
        setDestacados(response.data.productos)
      }
    } catch (error) {
      console.error('Error loading destacados:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (producto) => {
    const talleDisponible = producto.talles?.find(t => t.stock > 0)
    if (talleDisponible) {
      addItem(producto, talleDisponible.talle, 1)
      success('Producto agregado al carrito')
    }
  }

  const features = [
    {
      icon: Shield,
      title: 'Productos Oficiales',
      description: '100% originales con garantía de autenticidad',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Truck,
      title: 'Envíos Rápidos',
      description: 'Llegamos a todo el país en tiempo récord',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: CreditCard,
      title: 'Pago Seguro',
      description: 'Múltiples métodos de pago disponibles',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Star,
      title: 'Mejor Calidad',
      description: 'Camisetas premium de máxima durabilidad',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const categorias = [
    { 
      name: 'Liga Profesional',
      subtitle: 'Argentina',
      image: '../../public/categories/ligaargentina.webp',
      href: '/catalogo?liga=Liga%20Profesional',
      gradient: 'from-sky-500/80 to-blue-600/80'
    },
    { 
      name: 'Premier League',
      subtitle: 'Inglaterra',
      image: '../../public/categories/premier.jpg',
      href: '/catalogo?liga=Premier%20League',
      gradient: 'from-purple-500/80 to-pink-600/80'
    },
    { 
      name: 'LaLiga',
      subtitle: 'España',
      image: '../../public/categories/española.webp',
      href: '/catalogo?liga=LaLiga',
      gradient: 'from-red-500/80 to-orange-600/80'
    },
    { 
      name: 'Selecciones',
      subtitle: 'Mundiales',
      image: '../../public/categories/messi.webp',
      href: '/catalogo?liga=Selecciones',
      gradient: 'from-green-500/80 to-teal-600/80'
    }
  ]

  const [camisetaHero, setCamisetaHero] = useState(null)

  useEffect(() => {
    const cargarCamisetaHero = async () => {
      try {
        const response = await productoService.getAll({ limit: 1 })
        if (response.success && response.data.productos.length > 0) {
          setCamisetaHero(response.data.productos[0])
        }
      } catch (error) {
        console.error('Error cargando camiseta hero:', error)
      }
    }
    cargarCamisetaHero()
  }, [])

  const stats = [
    { value: '500+', label: 'Productos' },
    { value: '10K+', label: 'Clientes Felices' },
    { value: '50+', label: 'Equipos' },
    { value: '24/7', label: 'Soporte' }
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Mejorado */}
      <section className="relative min-h-[600px] md:min-h-[700px] bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
        {/* Animación de fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Contenido */}
            <div className="text-center lg:text-left">
              <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 animate-fade-in">
                ⚽ La mejor tienda de camisetas de fútbol
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 animate-slide-up leading-tight">
                Viste los colores
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                  de tu pasión
                </span>
              </h1>
              
              <p className="text-lg md:text-xl mb-8 text-primary-100 animate-slide-up animation-delay-200 max-w-xl">
                Encuentra las camisetas oficiales de tus equipos y selecciones favoritas. Envíos a todo el país.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up animation-delay-300">
                <Link to="/catalogo">
                  <Button size="lg" variant="secondary" className="shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300">
                    Explorar Catálogo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/catalogo?orden=precio_desc">
                  <Button 
                    size="lg" 
                    className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 transition-all duration-300"
                  >
                    Ver Ofertas
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mt-12 animate-fade-in animation-delay-500">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-yellow-300">{stat.value}</div>
                    <div className="text-xs md:text-sm text-primary-200">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Imagen de camiseta real */}
            <div className="hidden lg:block relative animate-float">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl blur-3xl opacity-30"></div>
              <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
                {camisetaHero ? (
                  <Link to={`/producto/${camisetaHero.id}`} className="block group">
                    <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-xl">
                      <img
                        src={`http://localhost/goalshop/backend/public/${camisetaHero.imagen_principal}`}
                        alt={camisetaHero.equipo}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = '/images/placeholder.jpg'
                        }}
                      />
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-white font-bold text-xl">{camisetaHero.equipo}</p>
                      <p className="text-yellow-300 font-bold text-2xl mt-2">{formatPrice(camisetaHero.precio)}</p>
                    </div>
                  </Link>
                ) : (
                  <div className="aspect-square bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-2xl flex items-center justify-center">
                    <Shirt className="h-48 w-48 text-white/80 animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Wave mejorada */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20 md:h-32" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H0V0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Features - Mejorado con tarjetas */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-gray-600 text-lg">
              La mejor experiencia de compra garantizada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card 
                  key={index} 
                  className="p-6 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                  hover
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Ofertas - NUEVO */}
      <section className="py-20 bg-gradient-to-br from-red-600 via-orange-600 to-yellow-500 relative overflow-hidden">
        {/* Patrón de fondo animado */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block animate-bounce mb-4">
              <div className="bg-white text-red-600 px-6 py-3 rounded-full font-black text-lg shadow-2xl">
                🔥 ¡OFERTAS INCREÍBLES!
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
              Aprovechá Estos Precios
            </h2>
            <p className="text-white/90 text-xl font-medium max-w-2xl mx-auto">
              Las mejores camisetas a precios que no vas a creer
            </p>
          </div>

          {/* Grid de ofertas */}
          {loadingOfertas ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl h-96 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ofertas.map((producto, index) => (
                <Link
                  key={producto.id}
                  to={`/producto/${producto.id}`}
                  className="group relative"
                >
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
                    {/* Badge de descuento */}
                    <div className="absolute top-3 left-3 z-10">
                      <div className="bg-red-600 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                        OFERTA
                      </div>
                    </div>

                    {/* Badge de posición */}
                    <div className="absolute top-3 right-3 z-10">
                      <div className="bg-yellow-400 text-gray-900 w-10 h-10 rounded-full flex items-center justify-center font-black shadow-lg">
                        #{index + 1}
                      </div>
                    </div>

                    {/* Imagen */}
                    <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden relative">
                      <img
                        src={`http://localhost/goalshop/backend/public/${producto.imagen_principal}`}
                        alt={producto.equipo}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = '/images/placeholder.jpg'
                        }}
                      />
                      {/* Overlay en hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                        {producto.equipo}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-500 text-sm line-through">
                            {formatPrice(parseFloat(producto.precio) * 1.3)}
                          </p>
                          <p className="text-red-600 font-black text-2xl">
                            {formatPrice(producto.precio)}
                          </p>
                        </div>
                        <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                          -30%
                        </div>
                      </div>

                      {/* Botón */}
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          handleAddToCart(producto)
                        }}
                        className="w-full mt-4 bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 rounded-lg font-bold hover:from-red-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        Agregar al Carrito
                      </button>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="text-center mt-12">
            <div className="inline-block bg-white rounded-2xl shadow-2xl p-2">
              <Link to="/catalogo?orden=precio_asc">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700 shadow-lg font-bold text-lg px-8"
                >
                  Ver Todas las Ofertas
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías - Mejorado */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explora por Liga
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Las mejores ligas del mundo en un solo lugar
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categorias.map((categoria, i) => (
              <Link
                key={i}
                to={categoria.href}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <img
                  src={categoria.image}
                  alt={categoria.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${categoria.gradient} opacity-80 group-hover:opacity-90 transition-opacity`} />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="transform group-hover:scale-110 transition-transform duration-300">
                    <h3 className="text-white font-bold text-xl md:text-2xl mb-1 drop-shadow-lg">
                      {categoria.name}
                    </h3>
                    <p className="text-white/90 text-sm font-medium">
                      {categoria.subtitle}
                    </p>
                  </div>
                </div>
                
                {/* Efecto de brillo en hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                🔥 Últimas Novedades
              </h2>
              <p className="text-gray-600 text-lg">Las camisetas más recientes</p>
            </div>
            <Link to="/catalogo">
              <Button variant="outline" size="lg" className="group">
                Ver Todo
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <ProductGrid
            productos={destacados}
            loading={loading}
            onAddToCart={handleAddToCart}
          />
        </div>
      </section>

      {/* Favoritos */}
      {favoritos.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-red-50 to-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Heart className="h-8 w-8 text-red-500 fill-current animate-pulse" />
                Tus Favoritos
              </h2>
              <Link 
                to="/favoritos"
                className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-1 group"
              >
                Ver todos 
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {favoritos.slice(0, 5).map((producto) => (
                <Link 
                  key={producto.id}
                  to={`/producto/${producto.id}`}
                  className="group"
                >
                  <Card hover className="p-0 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden relative">
                      <img
                        src={`http://localhost/goalshop/backend/public/${producto.imagen_principal}`}
                        alt={producto.nombre}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = '/images/placeholder.jpg';
                        }}
                      />
                      <div className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-lg">
                        <Heart className="h-4 w-4 fill-current" />
                      </div>
                    </div>
                    <div className="p-3 md:p-4">
                      <h3 className="font-bold text-sm md:text-base text-gray-900 truncate group-hover:text-primary-600 transition-colors">
                        {producto.equipo}
                      </h3>
                      <p className="text-primary-600 font-bold text-base md:text-lg mt-1">
                        {formatPrice(producto.precio)}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Final - Mejorado */}
      <section className="relative py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
        {/* Patrón de fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 right-0 bottom-0" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '50px 50px'}}></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
              ¿Listo para vestir los colores de tu equipo?
            </h2>
            <p className="text-xl text-primary-100 mb-10 leading-relaxed">
              Miles de camisetas oficiales te están esperando. Encuentra la tuya y recíbela en la puerta de tu casa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/catalogo">
                <Button size="lg" variant="secondary" className="shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 text-lg px-8">
                  Explorar Ahora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contacto">
                <Button 
                  size="lg" 
                  className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 transition-all duration-300 text-lg px-8"
                >
                  Contactanos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-300 { animation-delay: 0.3s; }
        .animation-delay-500 { animation-delay: 0.5s; }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>
    </div>
  )
}

export default Home