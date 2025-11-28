<?php
require_once __DIR__ . '/../vendor/autoload.php';

// Determinar el ambiente (producción o test)
$environment = getenv('MP_ENVIRONMENT') ?: 'test';

// Cargar credenciales según el ambiente
if ($environment === 'production') {
    $accessToken = getenv('MP_ACCESS_TOKEN_PROD');
    $publicKey = getenv('MP_PUBLIC_KEY_PROD');
    error_log("🔴 MERCADO PAGO - MODO PRODUCCIÓN (PAGOS REALES)");
} else {
    $accessToken = getenv('MP_ACCESS_TOKEN_TEST');
    $publicKey = getenv('MP_PUBLIC_KEY_TEST');
    error_log("🟢 Mercado Pago - Modo TEST (Pruebas)");
}

// Validar que existan las credenciales
if (!$accessToken || !$publicKey) {
    error_log("❌ ERROR: Credenciales de Mercado Pago no encontradas en .env");
    error_log("   Ambiente actual: " . $environment);
    error_log("   Verifica que tengas MP_ACCESS_TOKEN_" . strtoupper($environment) . " en tu .env");
    die("Error de configuración de Mercado Pago");
}

// Configurar SDK
MercadoPago\SDK::setAccessToken($accessToken);

// Exportar la public key para usarla en el frontend si es necesario
define('MP_PUBLIC_KEY', $publicKey);
define('MP_ENVIRONMENT', $environment);