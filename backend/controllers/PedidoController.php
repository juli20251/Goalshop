<?php
require_once __DIR__ . '/../models/Pedido.php';
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../utils/Validator.php';
require_once __DIR__ . '/../utils/Auth.php';

class PedidoController {
    private $model;

    public function __construct() {
        $this->model = new Pedido();
    }

    public function store() {
        try {
            $data = json_decode(file_get_contents('php://input'), true);

            // ✅ DEBUG MEJORADO
            error_log('========== INICIO DEBUG PEDIDO ==========');
            error_log('RAW INPUT: ' . file_get_contents('php://input'));
            error_log('Datos decodificados: ' . print_r($data, true));
            error_log('Metodo de pago recibido: ' . ($data['metodo_pago'] ?? 'NO VIENE'));
            error_log('Tipo de dato: ' . gettype($data['metodo_pago'] ?? null));
            error_log('========== FIN DEBUG PEDIDO ==========');

            if (empty($data['items']) || !is_array($data['items'])) {
                Response::error('El pedido debe contener al menos un producto', 422);
            }

            if (!isset($data['total']) || !is_numeric($data['total'])) {
                Response::error('Total del pedido inválido', 422);
            }

            // Obtener usuario autenticado
            $usuario_id = Auth::getUserId();
            if (!$usuario_id) {
                Response::unauthorized('Debe iniciar sesión para crear un pedido');
            }

            // Validación de items y verificación de stock
            $db = Database::getInstance()->getConnection();
            $totalCalculado = 0;
            
            foreach ($data['items'] as $index => $item) {
                if (empty($item['producto_id'])) {
                    Response::error("Item {$index}: falta producto_id", 422);
                }
                if (empty($item['talle'])) {
                    Response::error("Item {$index}: falta talle", 422);
                }
                if (empty($item['cantidad']) || $item['cantidad'] <= 0) {
                    Response::error("Item {$index}: cantidad inválida", 422);
                }
                if (empty($item['precio_unitario']) || $item['precio_unitario'] <= 0) {
                    Response::error("Item {$index}: precio inválido", 422);
                }

                // Verificar stock disponible
                $checkStockQuery = "SELECT stock FROM producto_talles 
                                   WHERE producto_id = ? AND talle = ?";
                $checkStmt = $db->prepare($checkStockQuery);
                $checkStmt->execute([$item['producto_id'], $item['talle']]);
                $stockData = $checkStmt->fetch(PDO::FETCH_ASSOC);
                
                if (!$stockData || $stockData['stock'] < $item['cantidad']) {
                    Response::error(
                        "Stock insuficiente para el producto ID {$item['producto_id']}, talle {$item['talle']}. " .
                        "Disponible: " . ($stockData['stock'] ?? 0) . ", solicitado: {$item['cantidad']}", 
                        422
                    );
                }

                $totalCalculado += $item['cantidad'] * $item['precio_unitario'];
            }

            if (abs($totalCalculado - $data['total']) > 1) {
                Response::error(
                    "Total no coincide. Calculado: {$totalCalculado}, Enviado: {$data['total']}",
                    422
                );
            }

            // ✅ ASEGURARSE DE QUE EL MÉTODO DE PAGO SE PASE CORRECTAMENTE
            $metodoPago = isset($data['metodo_pago']) && !empty($data['metodo_pago']) 
                ? $data['metodo_pago'] 
                : 'no_especificado';

            error_log('🎯 Método de pago que se guardará: ' . $metodoPago);

            // Crear pedido
            $dataPedido = [
                'usuario_id' => $usuario_id,
                'items' => $data['items'],
                'total' => $data['total'],
                'costo_envio' => $data['costo_envio'] ?? 0,
                'metodo_pago' => $metodoPago, // ✅ USAR LA VARIABLE VALIDADA
                'estado' => 'pendiente',
                'nombre' => $data['nombre'] ?? null,
                'email' => $data['email'] ?? null,
                'telefono' => $data['telefono'] ?? null,
                'direccion' => $data['direccion'] ?? null,
                'ciudad' => $data['ciudad'] ?? null,
                'provincia' => $data['provincia'] ?? null,
                'codigo_postal' => $data['codigo_postal'] ?? null,
                'notas' => $data['notas'] ?? null
            ];

            error_log('📦 Datos del pedido a crear: ' . print_r($dataPedido, true));

            $pedido = $this->model->create($dataPedido);

            error_log('✅ Pedido creado con ID: ' . $pedido['id']);

            Response::created([
                'pedido' => $pedido,
                'redirect_url' => "/pago-ficticio?pedido_id={$pedido['id']}"
            ], 'Pedido creado exitosamente');

        } catch (Exception $e) {
            error_log('❌ Error en store pedido: ' . $e->getMessage());
            error_log('Stack trace: ' . $e->getTraceAsString());
            Response::serverError('Error al crear pedido: ' . $e->getMessage());
        }
    }

    public function misPedidos() {
        try {
            $usuario_id = Auth::getUserId();
            
            if (!$usuario_id) {
                Response::unauthorized('Debe iniciar sesión para ver sus pedidos');
            }

            error_log("Usuario ID obtenido: " . $usuario_id);

            $filters = [
                'usuario_id' => $usuario_id,
                'page' => $_GET['page'] ?? 1,
                'limit' => $_GET['limit'] ?? 20
            ];

            $pedidos = $this->model->getAll($filters);
            $total = $this->model->getCount($filters);

            Response::success([
                'pedidos' => $pedidos,
                'total' => $total,
                'page' => (int)$filters['page'],
                'limit' => (int)$filters['limit'],
                'pages' => ceil($total / $filters['limit'])
            ]);
        } catch (Exception $e) {
            error_log("Error en misPedidos: " . $e->getMessage());
            Response::serverError('Error al obtener tus pedidos: ' . $e->getMessage());
        }
    }

    public function show($id) {
        try {
            $pedido = $this->model->getById($id);

            if (!$pedido) {
                Response::notFound('Pedido no encontrado');
            }

            $usuario_id = Auth::getUserId();
            if ($usuario_id && $pedido['usuario_id'] != $usuario_id) {
                Response::unauthorized('No tienes permiso para ver este pedido');
            }

            Response::success($pedido);
        } catch (Exception $e) {
            Response::serverError('Error al obtener pedido: ' . $e->getMessage());
        }
    }

    public function cancelar($id) {
        try {
            $pedido = $this->model->getById($id);
            if (!$pedido) {
                Response::notFound('Pedido no encontrado');
            }

            $usuario_id = Auth::getUserId();
            if ($pedido['usuario_id'] != $usuario_id) {
                Response::unauthorized('No tienes permiso para cancelar este pedido');
            }

            if ($pedido['estado'] !== 'pendiente') {
                Response::error('Solo se pueden cancelar pedidos pendientes', 422);
            }

            $this->model->updateEstado($id, 'cancelado');
            $pedidoActualizado = $this->model->getById($id);

            Response::success($pedidoActualizado, 'Pedido cancelado exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al cancelar pedido: ' . $e->getMessage());
        }
    }

    public function updateEstado($id) {
        try {
            $pedido = $this->model->getById($id);
            if (!$pedido) {
                Response::notFound('Pedido no encontrado');
            }

            $data = json_decode(file_get_contents('php://input'), true);

            if (empty($data['estado'])) {
                Response::error('Estado requerido', 422);
            }

            $estadosValidos = ['pendiente', 'pagado', 'cancelado', 'enviado', 'entregado'];
            if (!in_array($data['estado'], $estadosValidos)) {
                Response::error('Estado inválido', 422);
            }

            $estadoAnterior = $pedido['estado'];
            $nuevoEstado = $data['estado'];

            if ($nuevoEstado === 'pagado' && $estadoAnterior !== 'pagado') {
                $this->descontarStock($pedido['items']);
            }

            if ($estadoAnterior === 'pagado' && $nuevoEstado !== 'pagado') {
                $this->devolverStock($pedido['items']);
            }

            $this->model->updateEstado($id, $nuevoEstado);
            $pedidoActualizado = $this->model->getById($id);

            Response::success($pedidoActualizado, 'Estado actualizado exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al actualizar estado: ' . $e->getMessage());
        }
    }

    public function destroy($id) {
        try {
            $pedido = $this->model->getById($id);
            if (!$pedido) {
                Response::notFound('Pedido no encontrado');
            }

            $this->model->delete($id);
            Response::success(null, 'Pedido eliminado exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al eliminar pedido: ' . $e->getMessage());
        }
    }

    private function descontarStock($items) {
        $db = Database::getInstance()->getConnection();
        
        foreach ($items as $item) {
            $query = "UPDATE producto_talles 
                     SET stock = stock - ? 
                     WHERE producto_id = ? AND talle = ? AND stock >= ?";
            
            $stmt = $db->prepare($query);
            $stmt->execute([
                $item['cantidad'],
                $item['producto_id'],
                $item['talle'],
                $item['cantidad']
            ]);

            if ($stmt->rowCount() === 0) {
                throw new Exception("No se pudo descontar stock para producto ID {$item['producto_id']}, talle {$item['talle']}");
            }

            error_log("Stock descontado: Producto {$item['producto_id']}, Talle {$item['talle']}, Cantidad: {$item['cantidad']}");
        }
    }

    private function devolverStock($items) {
        $db = Database::getInstance()->getConnection();
        
        foreach ($items as $item) {
            $query = "UPDATE producto_talles 
                     SET stock = stock + ? 
                     WHERE producto_id = ? AND talle = ?";
            
            $stmt = $db->prepare($query);
            $stmt->execute([
                $item['cantidad'],
                $item['producto_id'],
                $item['talle']
            ]);

            error_log("Stock devuelto: Producto {$item['producto_id']}, Talle {$item['talle']}, Cantidad: {$item['cantidad']}");
        }
    }
}