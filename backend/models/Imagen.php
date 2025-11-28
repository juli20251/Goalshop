<?php
// models/Imagen.php

class Imagen {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }

    public function create($productoId, $url, $orden = 0) {
        $query = "INSERT INTO imagenes (producto_id, url, orden) VALUES (:producto_id, :url, :orden)";
        $stmt = $this->db->prepare($query);
        $stmt->execute([
            ':producto_id' => $productoId,
            ':url' => $url,
            ':orden' => $orden
        ]);
        
        return $this->db->lastInsertId();
    }

    public function getById($id) {
        $query = "SELECT * FROM imagenes WHERE id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':id' => $id]);
        return $stmt->fetch();
    }

    public function getByProductoId($productoId) {
        $query = "SELECT * FROM imagenes WHERE producto_id = :producto_id ORDER BY orden";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':producto_id' => $productoId]);
        return $stmt->fetchAll();
    }

    public function update($id, $data) {
        $fields = [];
        $params = [':id' => $id];

        if (isset($data['url'])) {
            $fields[] = "url = :url";
            $params[':url'] = $data['url'];
        }

        if (isset($data['orden'])) {
            $fields[] = "orden = :orden";
            $params[':orden'] = $data['orden'];
        }

        if (empty($fields)) {
            return false;
        }

        $query = "UPDATE imagenes SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute($params);
    }

    public function delete($id) {
        // Obtener la imagen para eliminar el archivo
        $imagen = $this->getById($id);
        
        if ($imagen) {
            // Eliminar archivo físico si es local
            $this->deleteFile($imagen['url']);
            
            // Eliminar registro de BD
            $query = "DELETE FROM imagenes WHERE id = :id";
            $stmt = $this->db->prepare($query);
            return $stmt->execute([':id' => $id]);
        }

        return false;
    }

    public function deleteByProductoId($productoId) {
        // Obtener todas las imágenes del producto
        $imagenes = $this->getByProductoId($productoId);
        
        // Eliminar archivos físicos
        foreach ($imagenes as $imagen) {
            $this->deleteFile($imagen['url']);
        }

        // Eliminar registros
        $query = "DELETE FROM imagenes WHERE producto_id = :producto_id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':producto_id' => $productoId]);
    }

    private function deleteFile($url) {
        // Solo eliminar si es archivo local
        if (strpos($url, 'uploads/') !== false) {
            $filePath = __DIR__ . '/../public/' . $url;
            if (file_exists($filePath)) {
                unlink($filePath);
            }
        }
    }

    public function getMaxOrden($productoId) {
        $query = "SELECT MAX(orden) as max_orden FROM imagenes WHERE producto_id = :producto_id";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':producto_id' => $productoId]);
        $result = $stmt->fetch();
        return $result['max_orden'] ?? 0;
    }
}