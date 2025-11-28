<?php
// test_password.php
// Pon este archivo en: backend/public/test_password.php
// Accede desde: http://localhost/goalshop/backend/public/test_password.php

require_once __DIR__ . '/../config/database.php';

echo "<h1>Test de Contraseñas</h1>";
echo "<hr>";

$db = Database::getInstance()->getConnection();

// Obtener todos los usuarios
$query = "SELECT id, email, password_hash FROM usuarios";
$stmt = $db->query($query);
$usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo "<h2>Usuarios en la base de datos:</h2>";
echo "<table border='1' cellpadding='10'>";
echo "<tr><th>ID</th><th>Email</th><th>Hash</th><th>Test Password</th></tr>";

foreach ($usuarios as $user) {
    echo "<tr>";
    echo "<td>{$user['id']}</td>";
    echo "<td>{$user['email']}</td>";
    echo "<td>" . substr($user['password_hash'], 0, 30) . "...</td>";
    
    // Probar contraseñas comunes
    $passwords_to_test = ['123', 'secret', 'admin', 'password'];
    $match = false;
    $matched_password = '';
    
    foreach ($passwords_to_test as $pwd) {
        if (password_verify($pwd, $user['password_hash'])) {
            $match = true;
            $matched_password = $pwd;
            break;
        }
    }
    
    if ($match) {
        echo "<td style='color: green;'>✓ Password es: <strong>{$matched_password}</strong></td>";
    } else {
        echo "<td style='color: orange;'>⚠ No coincide con: " . implode(', ', $passwords_to_test) . "</td>";
    }
    
    echo "</tr>";
}

echo "</table>";

echo "<hr>";
echo "<h2>Generar nuevos hashes:</h2>";

$test_passwords = [
    '123' => password_hash('123', PASSWORD_DEFAULT),
    'admin' => password_hash('admin', PASSWORD_DEFAULT),
    'secret' => password_hash('secret', PASSWORD_DEFAULT)
];

echo "<table border='1' cellpadding='10'>";
echo "<tr><th>Password</th><th>Hash generado</th></tr>";

foreach ($test_passwords as $pwd => $hash) {
    echo "<tr>";
    echo "<td><strong>{$pwd}</strong></td>";
    echo "<td style='font-size: 11px;'>{$hash}</td>";
    echo "</tr>";
}

echo "</table>";

echo "<hr>";
echo "<h2>Actualizar contraseñas (copiar y ejecutar en SQL):</h2>";
echo "<pre>";
foreach ($usuarios as $user) {
    $newHash = password_hash('123', PASSWORD_DEFAULT);
    echo "-- Para {$user['email']} con password '123':\n";
    echo "UPDATE usuarios SET password_hash = '{$newHash}' WHERE email = '{$user['email']}';\n\n";
}
echo "</pre>";