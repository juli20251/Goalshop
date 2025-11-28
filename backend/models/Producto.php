<?php
// models/Producto.php

class Producto {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }

    public function getAll($filters = []) {
        $query = "SELECT p.*, 
                  GROUP_CONCAT(DISTINCT CONCAT(pt.talle, ':', pt.stock) SEPARATOR '|') as talles_stock,
                  (SELECT url FROM imagenes WHERE producto_id = p.id ORDER BY orden LIMIT 1) as imagen_principal
                  FROM productos p
                  LEFT JOIN producto_talles pt ON p.id = pt.producto_id
                  WHERE 1=1";
        
        $params = [];

        // Filtro de búsqueda
        if (!empty($filters['query'])) {
            $query .= " AND (p.nombre LIKE ? OR p.equipo LIKE ? OR p.descripcion LIKE ?)";
            $searchTerm = '%' . $filters['query'] . '%';
            $params[] = $searchTerm;
            $params[] = $searchTerm;
            $params[] = $searchTerm;
        }

        // Filtro por país
        if (!empty($filters['pais'])) {
            $query .= " AND p.pais = ?";
            $params[] = $filters['pais'];
        }

        // Filtro por liga
        if (!empty($filters['liga'])) {
            $query .= " AND p.liga = ?";
            $params[] = $filters['liga'];
        }

        // Filtro por categoría
        if (!empty($filters['categoria'])) {
            $query .= " AND p.categoria = ?";
            $params[] = $filters['categoria'];
        }

        // Filtro por color
        if (!empty($filters['color'])) {
            $query .= " AND p.color_principal LIKE ?";
            $params[] = '%' . $filters['color'] . '%';
        }

        // Filtro por rango de precio
        if (!empty($filters['precioMin'])) {
            $query .= " AND p.precio >= ?";
            $params[] = $filters['precioMin'];
        }

        if (!empty($filters['precioMax'])) {
            $query .= " AND p.precio <= ?";
            $params[] = $filters['precioMax'];
        }

        $query .= " GROUP BY p.id";

        // Ordenamiento
        $orden = $filters['orden'] ?? 'created_at_desc';
        switch ($orden) {
            case 'precio_asc':
                $query .= " ORDER BY p.precio ASC";
                break;
            case 'precio_desc':
                $query .= " ORDER BY p.precio DESC";
                break;
            case 'nombre_asc':
                $query .= " ORDER BY p.nombre ASC";
                break;
            case 'created_at_desc':
            default:
                $query .= " ORDER BY p.created_at DESC";
                break;
        }

        // Paginación
        $page = $filters['page'] ?? 1;
        $limit = $filters['limit'] ?? 20;
        $offset = ($page - 1) * $limit;
        
        $query .= " LIMIT ? OFFSET ?";
        $params[] = (int)$limit;
        $params[] = (int)$offset;

        $stmt = $this->db->prepare($query);
        $stmt->execute($params);
        $productos = $stmt->fetchAll();

        // Procesar talles
        foreach ($productos as &$producto) {
            $producto['talles'] = $this->parseTalles($producto['talles_stock'] ?? '');
            unset($producto['talles_stock']);
        }

        return $productos;
    }

    public function getById($id) {
        $query = "SELECT * FROM productos WHERE id = ?";
        $stmt = $this->db->prepare($query);
        $stmt->execute([$id]);
        $producto = $stmt->fetch();

        if ($producto) {
            $producto['talles'] = $this->getTallesByProductoId($id);
            $producto['imagenes'] = $this->getImagenesByProductoId($id);
        }

        return $producto;
    }

    public function create($data) {
        $query = "INSERT INTO productos (nombre, equipo, pais, liga, categoria, temporada, color_principal, precio, stock, descripcion) 
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        $stmt = $this->db->prepare($query);
        $stmt->execute([
            $data['nombre'],
            $data['equipo'],
            $data['pais'],
            $data['liga'],
            $data['categoria'],
            $data['temporada'],
            $data['color_principal'],
            $data['precio'],
            $data['stock'] ?? 0,
            $data['descripcion'] ?? null
        ]);

        $productoId = $this->db->lastInsertId();

        // Insertar talles si vienen
        if (!empty($data['talles']) && is_array($data['talles'])) {
            $this->saveTalles($productoId, $data['talles']);
        }

        return $this->getById($productoId);
    }

    public function update($id, $data) {
        $query = "UPDATE productos SET 
                  nombre = ?,
                  equipo = ?,
                  pais = ?,
                  liga = ?,
                  categoria = ?,
                  temporada = ?,
                  color_principal = ?,
                  precio = ?,
                  stock = ?,
                  descripcion = ?,
                  updated_at = CURRENT_TIMESTAMP
                  WHERE id = ?";
        
        $stmt = $this->db->prepare($query);
        $result = $stmt->execute([
            $data['nombre'],
            $data['equipo'],
            $data['pais'],
            $data['liga'],
            $data['categoria'],
            $data['temporada'],
            $data['color_principal'],
            $data['precio'],
            $data['stock'] ?? 0,
            $data['descripcion'] ?? null,
            $id
        ]);

        // Actualizar talles si vienen
        if (isset($data['talles']) && is_array($data['talles'])) {
            $this->deleteTallesByProductoId($id);
            $this->saveTalles($id, $data['talles']);
        }

        return $result;
    }

    public function delete($id) {
        $imagenes = $this->getImagenesByProductoId($id);
        foreach ($imagenes as $imagen) {
            $this->deleteImagenFile($imagen['url']);
        }

        $query = "DELETE FROM productos WHERE id = ?";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([$id]);
    }

    public function getTallesByProductoId($productoId) {
        $query = "SELECT talle, stock FROM producto_talles WHERE producto_id = ? ORDER BY 
                  FIELD(talle, 'XS', 'S', 'M', 'L', 'XL', 'XXL')";
        $stmt = $this->db->prepare($query);
        $stmt->execute([$productoId]);
        return $stmt->fetchAll();
    }

    public function getImagenesByProductoId($productoId) {
        $query = "SELECT * FROM imagenes WHERE producto_id = ? ORDER BY orden";
        $stmt = $this->db->prepare($query);
        $stmt->execute([$productoId]);
        return $stmt->fetchAll();
    }

    private function saveTalles($productoId, $talles) {
        $query = "INSERT INTO producto_talles (producto_id, talle, stock) VALUES (?, ?, ?)";
        $stmt = $this->db->prepare($query);
        
        foreach ($talles as $talle) {
            $stmt->execute([
                $productoId,
                $talle['talle'],
                $talle['stock'] ?? 0
            ]);
        }
    }

    private function deleteTallesByProductoId($productoId) {
        $query = "DELETE FROM producto_talles WHERE producto_id = ?";
        $stmt = $this->db->prepare($query);
        $stmt->execute([$productoId]);
    }

    private function parseTalles($tallesString) {
        if (empty($tallesString)) return [];
        
        $talles = [];
        $items = explode('|', $tallesString);
        
        foreach ($items as $item) {
            if (strpos($item, ':') !== false) {
                list($talle, $stock) = explode(':', $item);
                $talles[] = ['talle' => $talle, 'stock' => (int)$stock];
            }
        }
        
        return $talles;
    }

    private function deleteImagenFile($url) {
        if (strpos($url, 'uploads/') !== false) {
            $filePath = __DIR__ . '/../public/' . $url;
            if (file_exists($filePath)) {
                unlink($filePath);
            }
        }
    }

    public function getCount($filters = []) {
        $query = "SELECT COUNT(DISTINCT p.id) as total FROM productos p WHERE 1=1";
        $params = [];

        if (!empty($filters['query'])) {
            $query .= " AND (p.nombre LIKE ? OR p.equipo LIKE ? OR p.descripcion LIKE ?)";
            $searchTerm = '%' . $filters['query'] . '%';
            $params[] = $searchTerm;
            $params[] = $searchTerm;
            $params[] = $searchTerm;
        }

        if (!empty($filters['pais'])) {
            $query .= " AND p.pais = ?";
            $params[] = $filters['pais'];
        }

        if (!empty($filters['liga'])) {
            $query .= " AND p.liga = ?";
            $params[] = $filters['liga'];
        }

        if (!empty($filters['categoria'])) {
            $query .= " AND p.categoria = ?";
            $params[] = $filters['categoria'];
        }

        if (!empty($filters['color'])) {
            $query .= " AND p.color_principal LIKE ?";
            $params[] = '%' . $filters['color'] . '%';
        }

        if (!empty($filters['precioMin'])) {
            $query .= " AND p.precio >= ?";
            $params[] = $filters['precioMin'];
        }

        if (!empty($filters['precioMax'])) {
            $query .= " AND p.precio <= ?";
            $params[] = $filters['precioMax'];
        }

        $stmt = $this->db->prepare($query);
        $stmt->execute($params);
        return $stmt->fetch()['total'];
    }
}