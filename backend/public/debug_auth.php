<?php
// debug_auth.php - Ejecutar en el navegador para ver el estado de autenticación
// URL: http://localhost/goalshop/backend/public/debug_auth.php

session_start();
require_once __DIR__ . '/../config/database.php';

echo "<h1>Estado de Autenticación</h1>";
echo "<hr>";

// Verificar sesión PHP
echo "<h2>1. Sesión PHP</h2>";
echo "<pre>";
echo "Session ID: " . session_id() . "\n";
echo "Session Status: " . (session_status() === PHP_SESSION_ACTIVE ? "Activa" : "Inactiva") . "\n";
echo "\n_SESSION contenido:\n";
print_r($_SESSION);
echo "</pre>";

// Verificar headers
echo "<h2>2. Headers</h2>";
echo "<pre>";
$headers = getallheaders();
print_r($headers);
echo "</pre>";

// Verificar cookies
echo "<h2>3. Cookies</h2>";
echo "<pre>";
print_r($_COOKIE);
echo "</pre>";

// Verificar tokens en BD
echo "<h2>4. Tokens en Base de Datos</h2>";
try {
    $db = Database::getInstance()->getConnection();
    $query = "SELECT t.id, t.user_id, u.email, u.nombre, 
              LEFT(t.token, 10) as token_inicio, 
              t.expires_at, t.created_at 
              FROM tokens t 
              LEFT JOIN usuarios u ON t.user_id = u.id 
              ORDER BY t.created_at DESC 
              LIMIT 10";
    $stmt = $db->query($query);
    $tokens = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<pre>";
    if (empty($tokens)) {
        echo "No hay tokens en la base de datos\n";
    } else {
        foreach ($tokens as $token) {
            echo "ID: {$token['id']}\n";
            echo "User: {$token['nombre']} ({$token['email']})\n";
            echo "Token: {$token['token_inicio']}...\n";
            echo "Expira: {$token['expires_at']}\n";
            echo "Creado: {$token['created_at']}\n";
            echo "---\n";
        }
    }
    echo "</pre>";
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

// Verificar usuarios
echo "<h2>5. Usuarios en Base de Datos</h2>";
try {
    $db = Database::getInstance()->getConnection();
    $query = "SELECT id, nombre, email, rol, created_at FROM usuarios ORDER BY created_at DESC LIMIT 5";
    $stmt = $db->query($query);
    $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<pre>";
    foreach ($usuarios as $user) {
        echo "ID: {$user['id']}\n";
        echo "Nombre: {$user['nombre']}\n";
        echo "Email: {$user['email']}\n";
        echo "Rol: {$user['rol']}\n";
        echo "Creado: {$user['created_at']}\n";
        echo "---\n";
    }
    echo "</pre>";
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

echo "<hr>";
echo "<h2>Acciones</h2>";
echo "<ul>";
echo "<li><a href='?action=clear_session'>Limpiar Sesión</a></li>";
echo "<li><a href='?action=clear_tokens'>Limpiar Todos los Tokens</a></li>";
echo "</ul>";

// Acciones
if (isset($_GET['action'])) {
    if ($_GET['action'] === 'clear_session') {
        session_unset();
        session_destroy();
        echo "<p style='color: green;'>Sesión limpiada. <a href='debug_auth.php'>Recargar</a></p>";
    } elseif ($_GET['action'] === 'clear_tokens') {
        try {
            $db = Database::getInstance()->getConnection();
            $db->exec("DELETE FROM tokens");
            echo "<p style='color: green;'>Tokens eliminados. <a href='debug_auth.php'>Recargar</a></p>";
        } catch (Exception $e) {
            echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
        }
    }
}