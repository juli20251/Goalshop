<?php
require_once __DIR__ . '/../../models/Usuario.php';
require_once __DIR__ . '/../../utils/Response.php';

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? null;
$password = $data["password"] ?? null;
$role = "editor"; // puede ser cualquiera por defecto

if (!$email || !$password) {
    Response::error("Email y contraseña son obligatorios", 400);
}

$userModel = new User();

// verificar si ya existe
if ($userModel->findByEmail($email)) {
    Response::error("El usuario ya existe", 400);
}

// crear usuario
$created = $userModel->create($email, $password, $role);

if ($created) {
    Response::success("Usuario registrado correctamente");
} else {
    Response::error("Error al registrar usuario");
}
