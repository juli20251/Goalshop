<?php
// debug_producto.php
// Pon este archivo en: backend/public/debug_producto.php
// Accede desde: http://localhost/goalshop/backend/public/debug_producto.php?id=30

error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../config/database.php';

$productoId = $_GET['id'] ?? 30;

echo "<h1>Debug Producto ID: $productoId</h1>";
echo "<hr>";

try {
    $db = Database::getInstance()->getConnection();
    
    // Obtener producto con imagen principal
    $query = "SELECT p.*,
              (SELECT url FROM imagenes WHERE producto_id = p.id ORDER BY orden LIMIT 1) as imagen_principal
              FROM productos p
              WHERE p.id = ?";
    
    $stmt = $db->prepare($query);
    $stmt->execute([$productoId]);
    $producto = $stmt->fetch(PDO::FETCH_ASSOC);
    
    echo "<h2>Datos del Producto:</h2>";
    echo "<pre>";
    print_r($producto);
    echo "</pre>";
    
    echo "<hr>";
    
    echo "<h2>Imagen Principal:</h2>";
    if ($producto['imagen_principal']) {
        echo "<p><strong>URL:</strong> {$producto['imagen_principal']}</p>";
        echo "<p><strong>URL Completa:</strong> http://localhost/goalshop/backend/public/{$producto['imagen_principal']}</p>";
        echo "<img src='http://localhost/goalshop/backend/public/{$producto['imagen_principal']}' style='max-width: 300px;' />";
    } else {
        echo "<p style='color: red;'>❌ No tiene imagen_principal</p>";
    }
    
    echo "<hr>";
    
    echo "<h2>Todas las imágenes:</h2>";
    $imgQuery = "SELECT * FROM imagenes WHERE producto_id = ? ORDER BY orden";
    $imgStmt = $db->prepare($imgQuery);
    $imgStmt->execute([$productoId]);
    $imagenes = $imgStmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<pre>";
    print_r($imagenes);
    echo "</pre>";
    
    foreach ($imagenes as $img) {
        echo "<div style='margin: 10px; display: inline-block;'>";
        echo "<p>Orden: {$img['orden']}</p>";
        echo "<img src='http://localhost/goalshop/backend/public/{$img['url']}' style='max-width: 200px;' />";
        echo "</div>";
    }
    
} catch (Exception $e) {
    echo "<p style='color: red;'>Error: " . $e->getMessage() . "</p>";
}