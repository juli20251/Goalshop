<?php
require_once __DIR__ . '/../controllers/MercadoPagoController.php';

$controller = new MercadoPagoController();

if ($method === 'POST' && $uri === '/api/mercadopago/create') {
    $controller->create();
}
