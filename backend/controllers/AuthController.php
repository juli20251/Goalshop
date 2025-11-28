<?php
// controllers/AuthController.php
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../utils/Auth.php';
require_once __DIR__ . '/../config/database.php';

class AuthController {
    
    public function login() {
        try {
            $data = json_decode(file_get_contents('php://input'), true);

            if (empty($data['email']) || empty($data['password'])) {
                Response::error('Email y contraseña son requeridos', 422);
            }

            $db = Database::getInstance()->getConnection();
            
            // Buscar usuario por email - usando password_hash
            $query = "SELECT id, email, password_hash, rol, created_at FROM usuarios WHERE email = ?";
            $stmt = $db->prepare($query);
            $stmt->execute([$data['email']]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                Response::error('Credenciales inválidas', 401);
            }

            // Verificar contraseña
            if (!password_verify($data['password'], $user['password_hash'])) {
                Response::error('Credenciales inválidas', 401);
            }

            // Crear token de autenticación
            $token = Auth::createToken($user['id']);
            
            if (!$token) {
                error_log("Error: No se pudo generar el token para user_id: " . $user['id']);
                Response::serverError('Error al generar token de autenticación');
            }

            // Establecer sesión
            Auth::setUser($user);

            // Remover contraseña de la respuesta
            unset($user['password_hash']);

            // Log de éxito
            error_log("Login exitoso - User: " . $user['email'] . " - Token generado");

            Response::success([
                'user' => $user,
                'token' => $token
            ], 'Login exitoso');

        } catch (Exception $e) {
            error_log("Error en login: " . $e->getMessage());
            Response::serverError('Error en login: ' . $e->getMessage());
        }
    }

    public function logout() {
        try {
            $token = $this->getBearerToken();
            
            if ($token) {
                // Eliminar el token de la base de datos
                $db = Database::getInstance()->getConnection();
                $query = "DELETE FROM tokens WHERE token = ?";
                $stmt = $db->prepare($query);
                $stmt->execute([$token]);
            }

            Auth::logout();
            Response::success(null, 'Logout exitoso');

        } catch (Exception $e) {
            Response::serverError('Error en logout: ' . $e->getMessage());
        }
    }

    public function me() {
        try {
            if (!Auth::isAuthenticated()) {
                Response::unauthorized('No autenticado');
            }

            $userId = Auth::getUserId();
            $db = Database::getInstance()->getConnection();
            
            // Query adaptada - usar solo columnas que existen
            $query = "SELECT id, email, rol, created_at FROM usuarios WHERE id = ?";
            $stmt = $db->prepare($query);
            $stmt->execute([$userId]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                Response::notFound('Usuario no encontrado');
            }

            Response::success($user);

        } catch (Exception $e) {
            Response::serverError('Error al obtener usuario: ' . $e->getMessage());
        }
    }

    public function requireAuth() {
        if (!Auth::isAuthenticated()) {
            Response::unauthorized('Autenticación requerida');
        }
    }

    // Helper para obtener el token Bearer
    private function getBearerToken() {
        $headers = null;
        
        if (isset($_SERVER['Authorization'])) {
            $headers = trim($_SERVER['Authorization']);
        } elseif (isset($_SERVER['HTTP_AUTHORIZATION'])) {
            $headers = trim($_SERVER['HTTP_AUTHORIZATION']);
        } elseif (function_exists('apache_request_headers')) {
            $requestHeaders = apache_request_headers();
            $requestHeaders = array_combine(
                array_map('ucwords', array_keys($requestHeaders)), 
                array_values($requestHeaders)
            );
            
            if (isset($requestHeaders['Authorization'])) {
                $headers = trim($requestHeaders['Authorization']);
            }
        }

        if (!empty($headers)) {
            if (preg_match('/Bearer\s(\S+)/', $headers, $matches)) {
                return $matches[1];
            }
        }

        return null;
    }
}