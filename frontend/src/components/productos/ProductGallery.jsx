// src/components/productos/ProductGallery.jsx
import { useState } from 'react'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import Modal from '@components/common/Modal'

const ProductGallery = ({ imagenes = [] }) => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isZoomOpen, setIsZoomOpen] = useState(false)

  // Si no hay imágenes, mostrar placeholder
  const images = imagenes.length > 0 
    ? imagenes 
    : [{ url: '/placeholder.png', orden: 0 }]

  const currentImage = images[selectedIndex]

  const goToPrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <>
      <div className="space-y-4">
        {/* Imagen Principal */}
        <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
          <img
            src={currentImage.url?.startsWith('http') 
              ? currentImage.url 
              : `http://localhost/goalshop/backend/public/${currentImage.url}`
            }            
            alt={`Imagen ${selectedIndex + 1}`}
            className="w-full h-full object-cover"
          />

          {/* Zoom Button */}
          <button
            onClick={() => setIsZoomOpen(true)}
            className="absolute top-4 right-4 p-2 bg-white bg-opacity-90 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ZoomIn className="h-5 w-5 text-gray-700" />
          </button>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white bg-opacity-90 rounded-full shadow-lg hover:bg-opacity-100 transition-all"
              >
                <ChevronLeft className="h-6 w-6 text-gray-700" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white bg-opacity-90 rounded-full shadow-lg hover:bg-opacity-100 transition-all"
              >
                <ChevronRight className="h-6 w-6 text-gray-700" />
              </button>
            </>
          )}

          {/* Contador */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black bg-opacity-60 text-white text-sm rounded-full">
              {selectedIndex + 1} / {images.length}
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((imagen, index) => (
              <button
                key={imagen.id || index}
                onClick={() => setSelectedIndex(index)}
                className={`
                  relative aspect-square rounded-lg overflow-hidden border-2 transition-all
                  ${selectedIndex === index 
                    ? 'border-primary-600 ring-2 ring-primary-200' 
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <img
                  src={imagen.url?.startsWith('http') 
                  ? imagen.url 
                  : `http://localhost/goalshop/backend/public/${imagen.url}`
                }
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Modal de Zoom */}
      <Modal
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        size="xl"
        showCloseButton={true}
      >
        <div className="relative">
          <img
            src={currentImage.url?.startsWith('http') 
              ? currentImage.url 
              : `http://localhost/goalshop/backend/public/${currentImage.url}`
            }
            alt="Imagen ampliada"
            className="w-full h-auto rounded-lg"
          />
          
          {/* Navigation in Modal */}
          {images.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-4">
              <button
                onClick={goToPrevious}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <span className="text-sm text-gray-600">
                {selectedIndex + 1} / {images.length}
              </span>
              <button
                onClick={goToNext}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          )}
        </div>
      </Modal>
    </>
  )
}

export default ProductGallery