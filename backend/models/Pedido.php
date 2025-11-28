<?php
// models/Pedido.php

class Pedido {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }

    public function create($data) {
        try {
            $this->db->beginTransaction();

            // ✅ DEBUG: Ver qué llega al modelo
            error_log('🔵 MODELO - Datos recibidos: ' . print_r($data, true));
            error_log('🔵 MODELO - metodo_pago: ' . ($data['metodo_pago'] ?? 'NULL'));

            // Insertar pedido principal
            $query = "INSERT INTO pedidos (
                usuario_id,
                total, 
                metodo_pago, 
                estado,
                nombre,
                email,
                telefono,
                direccion,
                ciudad,
                provincia,
                codigo_postal,
                notas,
                costo_envio,
                created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())";

            $stmt = $this->db->prepare($query);
            
            // ✅ IMPORTANTE: El orden debe coincidir con la query
            $params = [
                $data['usuario_id'] ?? null,
                $data['total'],
                $data['metodo_pago'] ?? 'no_especificado',  // ✅ valor por defecto claro
                $data['estado'] ?? 'pendiente',
                $data['nombre'] ?? null,
                $data['email'] ?? null,
                $data['telefono'] ?? null,
                $data['direccion'] ?? null,
                $data['ciudad'] ?? null,
                $data['provincia'] ?? null,
                $data['codigo_postal'] ?? null,
                $data['notas'] ?? null,
                $data['costo_envio'] ?? 0
            ];

            // ✅ DEBUG: Ver qué se va a insertar
            error_log('🔵 MODELO - Params a insertar: ' . print_r($params, true));
            error_log('🔵 MODELO - Query: ' . $query);

            $stmt->execute($params);

            $pedidoId = $this->db->lastInsertId();
            
            error_log('🔵 MODELO - Pedido insertado con ID: ' . $pedidoId);

            // Insertar items del pedido
            $queryItems = "INSERT INTO pedido_items (
                pedido_id, 
                producto_id, 
                nombre,
                talle, 
                cantidad, 
                precio_unitario
            ) VALUES (?, ?, ?, ?, ?, ?)";

            $stmtItems = $this->db->prepare($queryItems);

            foreach ($data['items'] as $item) {
                $stmtItems->execute([
                    $pedidoId,
                    $item['producto_id'],
                    $item['nombre'] ?? '',
                    $item['talle'],
                    $item['cantidad'],
                    $item['precio_unitario']
                ]);
            }

            $this->db->commit();

            // ✅ Verificar que se guardó correctamente
            $pedidoCreado = $this->getById($pedidoId);
            error_log('🔵 MODELO - Pedido recuperado: ' . print_r($pedidoCreado, true));
            error_log('🔵 MODELO - metodo_pago recuperado: ' . ($pedidoCreado['metodo_pago'] ?? 'NULL'));

            return $pedidoCreado;

        } catch (Exception $e) {
            $this->db->rollBack();
            error_log('❌ MODELO - Error: ' . $e->getMessage());
            throw new Exception('Error al crear pedido: ' . $e->getMessage());
        }
    }

    public function getById($id) {
        $query = "SELECT p.*, 
                  GROUP_CONCAT(
                      JSON_OBJECT(
                          'id', pi.id,
                          'producto_id', pi.producto_id,
                          'nombre', COALESCE(pi.nombre, prod.nombre, prod.equipo),
                          'talle', pi.talle,
                          'cantidad', pi.cantidad,
                          'precio_unitario', pi.precio_unitario
                      )
                  ) as items_json
                  FROM pedidos p
                  LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
                  LEFT JOIN productos prod ON pi.producto_id = prod.id
                  WHERE p.id = ?
                  GROUP BY p.id";

        $stmt = $this->db->prepare($query);
        $stmt->execute([$id]);
        $pedido = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($pedido) {
            // Decodificar items
            if (!empty($pedido['items_json'])) {
                $pedido['items'] = json_decode('[' . $pedido['items_json'] . ']', true);
            } else {
                $pedido['items'] = [];
            }
            unset($pedido['items_json']);
        }

        return $pedido;
    }

    public function getAll($filters = []) {
        $query = "SELECT p.*, 
                  COUNT(pi.id) as total_items,
                  GROUP_CONCAT(
                      JSON_OBJECT(
                          'id', pi.id,
                          'producto_id', pi.producto_id,
                          'nombre', COALESCE(pi.nombre, prod.nombre, prod.equipo),
                          'talle', pi.talle,
                          'cantidad', pi.cantidad,
                          'precio_unitario', pi.precio_unitario
                      )
                  ) as items_json
                  FROM pedidos p
                  LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
                  LEFT JOIN productos prod ON pi.producto_id = prod.id
                  WHERE 1=1";
        
        $params = [];

        // ✅ Filtro por usuario_id
        if (!empty($filters['usuario_id'])) {
            $query .= " AND p.usuario_id = ?";
            $params[] = $filters['usuario_id'];
        }

        if (!empty($filters['estado'])) {
            $query .= " AND p.estado = ?";
            $params[] = $filters['estado'];
        }

        if (!empty($filters['metodo_pago'])) {
            $query .= " AND p.metodo_pago = ?";
            $params[] = $filters['metodo_pago'];
        }

        if (!empty($filters['fecha_desde'])) {
            $query .= " AND DATE(p.created_at) >= ?";
            $params[] = $filters['fecha_desde'];
        }

        if (!empty($filters['fecha_hasta'])) {
            $query .= " AND DATE(p.created_at) <= ?";
            $params[] = $filters['fecha_hasta'];
        }

        $query .= " GROUP BY p.id ORDER BY p.created_at DESC";

        // Paginación
        $page = $filters['page'] ?? 1;
        $limit = $filters['limit'] ?? 20;
        $offset = ($page - 1) * $limit;
        
        $query .= " LIMIT ? OFFSET ?";
        $params[] = (int)$limit;
        $params[] = (int)$offset;

        $stmt = $this->db->prepare($query);
        $stmt->execute($params);
        
        $pedidos = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Decodificar items para cada pedido
        foreach ($pedidos as &$pedido) {
            if (!empty($pedido['items_json'])) {
                $pedido['items'] = json_decode('[' . $pedido['items_json'] . ']', true);
            } else {
                $pedido['items'] = [];
            }
            unset($pedido['items_json']);
        }

        return $pedidos;
    }

    public function getCount($filters = []) {
        $query = "SELECT COUNT(*) as total FROM pedidos WHERE 1=1";
        $params = [];

        // ✅ Filtro por usuario_id
        if (!empty($filters['usuario_id'])) {
            $query .= " AND usuario_id = ?";
            $params[] = $filters['usuario_id'];
        }

        if (!empty($filters['estado'])) {
            $query .= " AND estado = ?";
            $params[] = $filters['estado'];
        }

        if (!empty($filters['metodo_pago'])) {
            $query .= " AND metodo_pago = ?";
            $params[] = $filters['metodo_pago'];
        }

        if (!empty($filters['fecha_desde'])) {
            $query .= " AND DATE(created_at) >= ?";
            $params[] = $filters['fecha_desde'];
        }

        if (!empty($filters['fecha_hasta'])) {
            $query .= " AND DATE(created_at) <= ?";
            $params[] = $filters['fecha_hasta'];
        }

        $stmt = $this->db->prepare($query);
        $stmt->execute($params);
        
        return $stmt->fetch(PDO::FETCH_ASSOC)['total'];
    }

    public function updateEstado($id, $estado) {
        $query = "UPDATE pedidos SET estado = ?, updated_at = NOW() WHERE id = ?";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([$estado, $id]);
    }

    public function delete($id) {
        try {
            $this->db->beginTransaction();

            // Eliminar items primero
            $query = "DELETE FROM pedido_items WHERE pedido_id = ?";
            $stmt = $this->db->prepare($query);
            $stmt->execute([$id]);

            // Eliminar pedido
            $query = "DELETE FROM pedidos WHERE id = ?";
            $stmt = $this->db->prepare($query);
            $stmt->execute([$id]);

            $this->db->commit();
            return true;

        } catch (Exception $e) {
            $this->db->rollBack();
            throw new Exception('Error al eliminar pedido: ' . $e->getMessage());
        }
    }

    public function updateMpPaymentId($id, $mpPaymentId) {
        $sql = "UPDATE pedidos SET mp_payment_id = :mp_payment_id WHERE id = :id";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            ':mp_payment_id' => $mpPaymentId,
            ':id' => $id
        ]);
    }
}