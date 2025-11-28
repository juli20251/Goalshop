<?php

header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Credentials: true');

session_start();
header('Content-Type: application/json');

$host = 'localhost';
$dbname = 'goalshop';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        
        $email = $_POST['email'] ?? '';
        $password = $_POST['password'] ?? '';

        if (empty($email) || empty($password)) {
            echo json_encode([
                'success' => false,
                'message' => 'Por favor completa todos los campos'
            ]);
            exit;
        }

        $stmt = $pdo->prepare("SELECT id, email, password_hash, rol FROM usuarios WHERE email = :email");
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($password, $user['password_hash'])) {

            // Update last login
            $pdo->prepare("UPDATE usuarios SET last_login = NOW() WHERE id = :id")
                ->execute(['id' => $user['id']]);

            // Save session
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_email'] = $user['email'];
            $_SESSION['user_role'] = $user['rol'];

            // RESPUESTA COMPLETA QUE ESPERA TU FRONTEND
            echo json_encode([
                'success' => true,
                'message' => 'Login exitoso',
                'user_id' => $user['id'],
                'email' => $user['email'],
                'role' => $user['rol']
            ]);
            exit;
        }

        echo json_encode([
            'success' => false,
            'message' => 'Email o contraseña incorrectos'
        ]);
        exit;
    }

    echo json_encode([
        'success' => false,
        'message' => 'Método no permitido'
    ]);

} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error de conexión a la base de datos: ' . $e->getMessage()
    ]);
}
