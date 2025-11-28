import React from 'react';
import { Link } from 'react-router-dom';

const CheckoutFailure = () => {
  return (
    <div className="container mx-auto px-4 py-8 text-center">
      <div className="max-w-md mx-auto">
        <div className="mb-4">
          <svg className="w-16 h-16 text-red-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold mb-4">Error en el Pago</h1>
        <p className="text-gray-600 mb-6">
          Hubo un problema al procesar tu pago. Por favor, intenta nuevamente.
        </p>
        <div className="space-x-4">
          <Link 
            to="/checkout" 
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 inline-block"
          >
            Reintentar
          </Link>
          <Link 
            to="/carrito" 
            className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 inline-block"
          >
            Volver al Carrito
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutFailure;