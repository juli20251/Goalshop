<?php
// public/index.php

// Configuración de errores
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Headers CORS
require_once __DIR__ . '/../config/cors.php';
CorsConfig::handle();

// Autoload de clases
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../controllers/ProductoController.php';
require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/PedidoController.php';
require_once __DIR__ . '/../controllers/ImagenController.php';
require_once __DIR__ . '/../controllers/FavoritoController.php';
require_once __DIR__ . '/../models/Favorito.php';

// Obtener la URI y el método
$requestUri = $_SERVER['REQUEST_URI'];
$requestMethod = $_SERVER['REQUEST_METHOD'];

// Remover query string
$uri = parse_url($requestUri, PHP_URL_PATH);

// Remover el prefijo de la carpeta si existe (ajustar según tu configuración)
$baseDir = '/goalshop/backend/public';
if (strpos($uri, $baseDir) === 0) {
    $uri = substr($uri, strlen($baseDir));
}

// Remover slashes al inicio y final
$uri = trim($uri, '/');

// Función helper para extraer parámetros de ruta
function matchRoute($pattern, $uri) {
    $pattern = str_replace('/', '\/', $pattern);
    $pattern = preg_replace('/\{[a-zA-Z0-9_]+\}/', '([a-zA-Z0-9_-]+)', $pattern);
    $pattern = '/^' . $pattern . '$/';
    
    if (preg_match($pattern, $uri, $matches)) {
        array_shift($matches); // Remover el match completo
        return $matches;
    }
    
    return false;
}

// Router
try {
    // === RUTAS DE PRODUCTOS ===
    if ($uri === 'api/productos' && $requestMethod === 'GET') {
        $controller = new ProductoController();
        $controller->index();
    }
    elseif (($params = matchRoute('api/productos/{id}', $uri)) && $requestMethod === 'GET') {
        $controller = new ProductoController();
        $controller->show($params[0]);
    }
    elseif ($uri === 'api/productos' && $requestMethod === 'POST') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new ProductoController();
        $controller->store();
    }
    elseif (($params = matchRoute('api/productos/{id}', $uri)) && $requestMethod === 'PUT') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new ProductoController();
        $controller->update($params[0]);
    }
    elseif (($params = matchRoute('api/productos/{id}', $uri)) && $requestMethod === 'DELETE') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new ProductoController();
        $controller->destroy($params[0]);
    }
    
    // === RUTAS DE IMÁGENES ===
    elseif (($params = matchRoute('api/productos/{id}/imagenes', $uri)) && $requestMethod === 'POST') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new ImagenController();
        $controller->upload($params[0]);
    }
    elseif (($params = matchRoute('api/productos/{id}/imagenes', $uri)) && $requestMethod === 'GET') {
        $controller = new ImagenController();
        $controller->getByProducto($params[0]);
    }
    elseif (($params = matchRoute('api/productos/{id}/imagenes/orden', $uri)) && $requestMethod === 'PUT') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new ImagenController();
        $controller->updateOrden($params[0]);
    }
    elseif (($params = matchRoute('api/imagenes/{id}', $uri)) && $requestMethod === 'DELETE') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new ImagenController();
        $controller->destroy($params[0]);
    }
    
    // === RUTAS DE AUTENTICACIÓN ===
    elseif ($uri === 'api/auth/login' && $requestMethod === 'POST') {
        $controller = new AuthController();
        $controller->login();
    }
    elseif ($uri === 'api/auth/logout' && $requestMethod === 'POST') {
        $controller = new AuthController();
        $controller->logout();
    }
    elseif ($uri === 'api/auth/me' && $requestMethod === 'GET') {
        $controller = new AuthController();
        $controller->me();
    }
    
    // === RUTAS DE PEDIDOS ===
    // ⚡ IMPORTANTE: mis-pedidos debe ir ANTES de {id}
    elseif ($uri === 'api/mis-pedidos' && $requestMethod === 'GET') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new PedidoController();
        $controller->misPedidos();
    }
    elseif (($params = matchRoute('api/pedidos/{id}/cancelar', $uri)) && $requestMethod === 'PUT') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new PedidoController();
        $controller->cancelar($params[0]);
    }
    elseif ($uri === 'api/pedidos' && $requestMethod === 'GET') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new PedidoController();
        $controller->index();
    }
    elseif (($params = matchRoute('api/pedidos/{id}', $uri)) && $requestMethod === 'GET') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new PedidoController();
        $controller->show($params[0]);
    }
    elseif ($uri === 'api/pedidos' && $requestMethod === 'POST') {
        $controller = new PedidoController();
        $controller->store();
    }
    elseif (($params = matchRoute('api/pedidos/{id}/estado', $uri)) && $requestMethod === 'PUT') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new PedidoController();
        $controller->updateEstado($params[0]);
    }
    elseif (($params = matchRoute('api/pedidos/{id}', $uri)) && $requestMethod === 'DELETE') {
        $authController = new AuthController();
        $authController->requireAuth();
        
        $controller = new PedidoController();
        $controller->destroy($params[0]);
    }
    elseif ($uri === 'api/pedidos/webhook' && $requestMethod === 'POST') {
        $controller = new PedidoController();
        $controller->webhook();
    }
    elseif ($uri === 'api/mercadopago/procesar-simulado' && $requestMethod === 'POST') {
        $controller = new MercadoPagoController();
        $controller->procesarPagoSimulado();
    }
    
    // === RUTAS DE FAVORITOS ===
    elseif ($uri === 'api/favoritos' && $requestMethod === 'GET') {
        $authController = new AuthController();
        $authController->requireAuth();

        $controller = new FavoritoController();
        $controller->index();
    }
    elseif ($uri === 'api/favoritos' && $requestMethod === 'POST') {
        $authController = new AuthController();
        $authController->requireAuth();

        $controller = new FavoritoController();
        $controller->store();
    }
    elseif (($params = matchRoute('api/favoritos/{productoId}', $uri)) && $requestMethod === 'DELETE') {
        $authController = new AuthController();
        $authController->requireAuth();

        $controller = new FavoritoController();
        $controller->destroy($params[0]);
    }
    elseif (($params = matchRoute('api/favoritos/check/{productoId}', $uri)) && $requestMethod === 'GET') {
        $authController = new AuthController();
        $authController->requireAuth();

        $controller = new FavoritoController();
        $controller->check($params[0]);
    }

    // === RUTA NO ENCONTRADA ===
    else {
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode([
            'success' => false,
            'message' => 'Ruta no encontrada',
            'uri' => $uri,
            'method' => $requestMethod
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Error interno del servidor',
        'error' => $e->getMessage()
    ]);
}