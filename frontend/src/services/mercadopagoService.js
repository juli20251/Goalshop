// src/services/mercadopagoService.js
const mercadopagoService = {
  /**
   * Crear preferencia de pago SIMULADA
   * No llama al backend, solo genera una URL simulada
   */
  createPreference: async (data) => {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // Codificar items en base64 para pasarlos por URL
    const itemsEncoded = btoa(JSON.stringify(data.items))
    
    // Retornar URL simulada con parámetros
    return {
      success: true,
      data: {
        init_point: `/pago-simulado?pedido_id=${data.pedido_id}&total=${data.total}&items=${itemsEncoded}`
      },
      message: 'Preferencia creada (simulada)'
    }
  }
}

export default mercadopagoService