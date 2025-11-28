<?php
// config/cors.php

class CorsConfig {
    public static function handle() {
        // Obtener origen
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        
        // Lista de orígenes permitidos
        $allowedOrigins = [
            'http://localhost:5173',
            'http://localhost:3000',
            'http://127.0.0.1:5173'
        ];
        
        // Verificar si el origen está permitido
        if (in_array($origin, $allowedOrigins)) {
            // Permitir el origen específico (NO usar *)
            header("Access-Control-Allow-Origin: $origin");
            header('Access-Control-Allow-Credentials: true');
            header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
            header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
            header('Access-Control-Max-Age: 86400');
        }
        
        // Manejar preflight (OPTIONS)
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit(0);
        }
    }
}