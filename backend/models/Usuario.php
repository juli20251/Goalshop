<?php
// models/Usuario.php

class Usuario {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }

    public function findByEmail($email) {
        $query = "SELECT * FROM usuarios WHERE email = :email";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':email' => $email]);
        return $stmt->fetch();
    }

    public function findById($id) {
        $query = "SELECT id, email, rol, created_at, last_login FROM usuarios WHERE id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':id' => $id]);
        return $stmt->fetch();
    }

    public function create($data) {
        $query = "INSERT INTO usuarios (email, password_hash, rol) VALUES (:email, :password_hash, :rol)";
        $stmt = $this->db->prepare($query);
        
        $passwordHash = password_hash($data['password'], PASSWORD_BCRYPT);
        
        $stmt->execute([
            ':email' => $data['email'],
            ':password_hash' => $passwordHash,
            ':rol' => $data['rol'] ?? 'editor'
        ]);

        return $this->db->lastInsertId();
    }

    public function verifyPassword($password, $hash) {
        return password_verify($password, $hash);
    }

    public function updateLastLogin($id) {
        $query = "UPDATE usuarios SET last_login = CURRENT_TIMESTAMP WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':id' => $id]);
    }

    public function getAll() {
        $query = "SELECT id, email, rol, created_at, last_login FROM usuarios ORDER BY created_at DESC";
        $stmt = $this->db->query($query);
        return $stmt->fetchAll();
    }

    public function delete($id) {
        $query = "DELETE FROM usuarios WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':id' => $id]);
    }
}