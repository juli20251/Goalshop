<?php
// models/Favorito.php

require_once __DIR__ . '/../config/database.php';

class Favorito {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }

    // Obtener todos los favoritos de un usuario con info del producto
    public function getByUserId($userId) {
        try {
            // Primero, obtener los favoritos básicos
            $query = "SELECT 
                        f.id as favorito_id,
                        f.producto_id,
                        f.created_at as fecha_agregado,
                        p.id,
                        p.nombre,
                        p.equipo,
                        p.pais,
                        p.liga,
                        p.categoria,
                        p.temporada,
                        p.color_principal,
                        p.precio,
                        p.stock,
                        p.descripcion
                      FROM favoritos f
                      INNER JOIN productos p ON f.producto_id = p.id
                      WHERE f.user_id = ?
                      ORDER BY f.created_at DESC";
            
            $stmt = $this->db->prepare($query);
            $stmt->execute([$userId]);
            $favoritos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Para cada favorito, agregar info adicional
            foreach ($favoritos as &$favorito) {
                // Agregar alias 'tipo' para compatibilidad con el frontend
                $favorito['tipo'] = $favorito['categoria'];
                
                // Obtener imagen principal
                $imgQuery = "SELECT url FROM imagenes WHERE producto_id = ? ORDER BY orden LIMIT 1";
                $imgStmt = $this->db->prepare($imgQuery);
                $imgStmt->execute([$favorito['id']]);
                $imagen = $imgStmt->fetch(PDO::FETCH_ASSOC);
                $favorito['imagen_principal'] = $imagen ? $imagen['url'] : null;
                
                // Obtener talles si existe la tabla
                try {
                    $tallesQuery = "SELECT talle, stock FROM producto_talles WHERE producto_id = ?";
                    $tallesStmt = $this->db->prepare($tallesQuery);
                    $tallesStmt->execute([$favorito['id']]);
                    $favorito['talles'] = $tallesStmt->fetchAll(PDO::FETCH_ASSOC);
                    
                    // Calcular stock total de talles
                    $stockTalles = 0;
                    foreach ($favorito['talles'] as $talle) {
                        $stockTalles += (int)$talle['stock'];
                    }
                    
                    // Si hay talles, usar ese stock, sino usar el stock directo
                    if (count($favorito['talles']) > 0) {
                        $favorito['stock'] = $stockTalles;
                    }
                } catch (Exception $e) {
                    // Si no existe tabla de talles, usar stock directo
                    $favorito['talles'] = [];
                }
            }
            
            return $favoritos;
            
        } catch (Exception $e) {
            error_log("Error en getByUserId: " . $e->getMessage());
            throw $e;
        }
    }

    // Agregar producto a favoritos
    public function add($userId, $productoId) {
        try {
            // Verificar si ya existe
            if ($this->isFavorite($userId, $productoId)) {
                throw new Exception('Duplicate entry');
            }

            $query = "INSERT INTO favoritos (user_id, producto_id) VALUES (?, ?)";
            $stmt = $this->db->prepare($query);
            $stmt->execute([$userId, $productoId]);
            
            return [
                'id' => $this->db->lastInsertId(),
                'user_id' => $userId,
                'producto_id' => $productoId
            ];
        } catch (Exception $e) {
            throw $e;
        }
    }

    // Eliminar producto de favoritos
    public function remove($userId, $productoId) {
        $query = "DELETE FROM favoritos WHERE user_id = ? AND producto_id = ?";
        $stmt = $this->db->prepare($query);
        $result = $stmt->execute([$userId, $productoId]);
        
        return $stmt->rowCount() > 0;
    }

    // Verificar si un producto está en favoritos
    public function isFavorite($userId, $productoId) {
        $query = "SELECT COUNT(*) as count FROM favoritos WHERE user_id = ? AND producto_id = ?";
        $stmt = $this->db->prepare($query);
        $stmt->execute([$userId, $productoId]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result['count'] > 0;
    }

    // Contar favoritos de un usuario
    public function countByUserId($userId) {
        $query = "SELECT COUNT(*) as total FROM favoritos WHERE user_id = ?";
        $stmt = $this->db->prepare($query);
        $stmt->execute([$userId]);
        return $stmt->fetch(PDO::FETCH_ASSOC)['total'];
    }
}