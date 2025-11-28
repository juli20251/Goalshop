<?php
// utils/Auth.php
require_once __DIR__ . '/../config/database.php';

class Auth {
    
    public static function getUserId() {
        // Primero intentar obtener desde la sesión
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        if (isset($_SESSION['user_id'])) {
            return $_SESSION['user_id'];
        }

        // Si no hay sesión, intentar obtener desde el token Bearer
        $token = self::getBearerToken();
        if ($token) {
            $userId = self::validateToken($token);
            if ($userId) {
                return $userId;
            }
        }

        return null;
    }

    public static function getUser() {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        return $_SESSION['user'] ?? null;
    }

    public static function isAuthenticated() {
        return self::getUserId() !== null;
    }

    public static function setUser($user) {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user'] = $user;
    }

    public static function logout() {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        session_unset();
        session_destroy();
    }

    // Obtener el token Bearer del header Authorization
    private static function getBearerToken() {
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

        // Si encontramos el header Authorization
        if (!empty($headers)) {
            if (preg_match('/Bearer\s(\S+)/', $headers, $matches)) {
                return $matches[1];
            }
        }

        return null;
    }

    // Validar el token y retornar el user_id
    private static function validateToken($token) {
        try {
            $db = Database::getInstance()->getConnection();
            
            // Buscar el token en la base de datos
            $query = "SELECT user_id, expires_at FROM tokens 
                      WHERE token = ? AND expires_at > NOW()";
            $stmt = $db->prepare($query);
            $stmt->execute([$token]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($result) {
                return $result['user_id'];
            }
        } catch (Exception $e) {
            error_log("Error validating token: " . $e->getMessage());
        }

        return null;
    }

    // Crear un nuevo token de autenticación
    public static function createToken($userId) {
        try {
            $db = Database::getInstance()->getConnection();
            $token = bin2hex(random_bytes(32));
            $expiresAt = date('Y-m-d H:i:s', strtotime('+30 days'));

            // Verificar que el usuario existe
            $checkQuery = "SELECT id FROM usuarios WHERE id = ?";
            $checkStmt = $db->prepare($checkQuery);
            $checkStmt->execute([$userId]);
            if (!$checkStmt->fetch()) {
                error_log("Error: Usuario no encontrado con ID: " . $userId);
                return null;
            }

            $query = "INSERT INTO tokens (user_id, token, expires_at) 
                      VALUES (?, ?, ?)";
            $stmt = $db->prepare($query);
            $result = $stmt->execute([$userId, $token, $expiresAt]);

            if (!$result) {
                error_log("Error al insertar token en BD");
                return null;
            }

            error_log("Token creado exitosamente para user_id: " . $userId);
            return $token;
        } catch (Exception $e) {
            error_log("Error creating token: " . $e->getMessage());
            return null;
        }
    }

    // Eliminar tokens expirados
    public static function cleanExpiredTokens() {
        try {
            $db = Database::getInstance()->getConnection();
            $query = "DELETE FROM tokens WHERE expires_at < NOW()";
            $stmt = $db->prepare($query);
            $stmt->execute();
        } catch (Exception $e) {
            error_log("Error cleaning tokens: " . $e->getMessage());
        }
    }
}