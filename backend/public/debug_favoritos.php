<?php
// debug_favoritos.php
// Pon este archivo en: backend/public/debug_favoritos.php
// Accede desde: http://localhost/goalshop/backend/public/debug_favoritos.php

error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../models/Favorito.php';
require_once __DIR__ . '/../utils/Auth.php';

echo "<h1>Debug Favoritos</h1>";
echo "<hr>";

// Simular usuario autenticado (usa el ID de tu usuario)
$userId = 6; // Cambia esto por tu user_id

echo "<h2>1. Testing Modelo Favorito</h2>";

try {
    $model = new Favorito();
    echo "<p style='color: green;'>✓ Modelo creado correctamente</p>";
    
    echo "<h3>Favoritos del usuario $userId:</h3>";
    $favoritos = $model->getByUserId($userId);
    
    echo "<pre>";
    print_r($favoritos);
    echo "</pre>";
    
    echo "<p style='color: green;'>✓ Consulta ejecutada correctamente</p>";
    echo "<p>Total de favoritos: " . count($favoritos) . "</p>";
    
} catch (Exception $e) {
    echo "<p style='color: red;'>✗ Error: " . $e->getMessage() . "</p>";
    echo "<pre>";
    echo $e->getTraceAsString();
    echo "</pre>";
}

echo "<hr>";
echo "<h2>2. Verificar tabla favoritos</h2>";

try {
    $db = Database::getInstance()->getConnection();
    
    // Ver estructura de la tabla
    echo "<h3>Estructura de la tabla favoritos:</h3>";
    $query = "DESCRIBE favoritos";
    $stmt = $db->query($query);
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th></tr>";
    foreach ($columns as $col) {
        echo "<tr>";
        echo "<td>{$col['Field']}</td>";
        echo "<td>{$col['Type']}</td>";
        echo "<td>{$col['Null']}</td>";
        echo "<td>{$col['Key']}</td>";
        echo "</tr>";
    }
    echo "</table>";
    
    // Ver datos
    echo "<h3>Datos en la tabla favoritos:</h3>";
    $query = "SELECT f.*, u.email, p.equipo 
              FROM favoritos f
              LEFT JOIN usuarios u ON f.user_id = u.id
              LEFT JOIN productos p ON f.producto_id = p.id
              LIMIT 10";
    $stmt = $db->query($query);
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>ID</th><th>User Email</th><th>Producto</th><th>Created At</th></tr>";
    foreach ($data as $row) {
        echo "<tr>";
        echo "<td>{$row['id']}</td>";
        echo "<td>{$row['email']}</td>";
        echo "<td>{$row['equipo']}</td>";
        echo "<td>{$row['created_at']}</td>";
        echo "</tr>";
    }
    echo "</table>";
    
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}

echo "<hr>";
echo "<h2>3. Verificar tabla productos</h2>";

try {
    $db = Database::getInstance()->getConnection();
    
    // Ver estructura de la tabla productos
    echo "<h3>Estructura de la tabla productos:</h3>";
    $query = "DESCRIBE productos";
    $stmt = $db->query($query);
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>Field</th><th>Type</th></tr>";
    foreach ($columns as $col) {
        echo "<tr>";
        echo "<td>{$col['Field']}</td>";
        echo "<td>{$col['Type']}</td>";
        echo "</tr>";
    }
    echo "</table>";
    
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}