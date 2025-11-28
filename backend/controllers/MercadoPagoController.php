<?php
require_once __DIR__ . '/../models/Pedido.php';
require_once __DIR__ . '/../utils/Response.php';

class MercadoPagoController
{
    public function create()
    {
        try {
            // Datos enviados desde el frontend
            $data = json_decode(file_get_contents("php://input"), true);

            if (empty($data['pedido_id']) || empty($data['items'])) {
                Response::error("Datos incompletos para crear la preferencia", 422);
            }

            // Calcular total
            $total = 0;
            foreach ($data['items'] as $producto) {
                $total += floatval($producto['precio_unitario']) * intval($producto['cantidad']);
            }

            // Generar ID único para la "transacción"
            $preference_id = 'FAKE_' . uniqid() . '_' . time();

            // URL del frontend
            $frontend_url = getenv('FRONTEND_URL') ?? 'http://localhost:5173';

            // En lugar de Mercado Pago, redirigir a nuestra página de pago ficticia
            $init_point = $frontend_url . "/pago-simulado?" . http_build_query([
                'pedido_id' => $data['pedido_id'],
                'preference_id' => $preference_id,
                'total' => $total,
                'items' => base64_encode(json_encode($data['items']))
            ]);

            Response::success([
                "init_point" => $init_point,
                "preference_id" => $preference_id,
                "total" => $total
            ], "Preferencia creada (modo simulado)");
            
        } catch (Exception $e) {
            error_log("Error MercadoPagoController::create → " . $e->getMessage());
            Response::serverError("Error al crear preferencia de pago");
        }
    }

    // Endpoint para procesar el pago simulado
    public function procesarPagoSimulado()
    {
        try {
            $data = json_decode(file_get_contents("php://input"), true);

            if (empty($data['pedido_id']) || empty($data['preference_id'])) {
                Response::error("Datos incompletos", 422);
            }

            // Aquí simularíamos guardar el pago en la BD
            // Por ahora solo respondemos con éxito
            
            $payment_id = 'PAY_' . uniqid();
            
            Response::success([
                "payment_id" => $payment_id,
                "status" => "approved",
                "pedido_id" => $data['pedido_id']
            ], "Pago procesado exitosamente");

        } catch (Exception $e) {
            error_log("Error procesarPagoSimulado → " . $e->getMessage());
            Response::serverError("Error al procesar el pago");
        }
    }
}