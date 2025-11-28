<?php
// controllers/ProductoController.php

require_once __DIR__ . '/../models/Producto.php';
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../utils/Validator.php';

class ProductoController {
    private $model;

    public function __construct() {
        $this->model = new Producto();
    }



public function index() {
    try {
        $db = Database::getInstance()->getConnection();
        
        // Obtener parámetros de filtrado y paginación
        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 20;
        $offset = ($page - 1) * $limit;
        
        // Construir query
        $query = "SELECT p.*,
                  (SELECT url FROM imagenes WHERE producto_id = p.id ORDER BY orden LIMIT 1) as imagen_principal
                  FROM productos p
                  WHERE 1=1";
        
        $params = [];
        
        // Filtros opcionales
        if (!empty($_GET['liga'])) {
            $query .= " AND p.liga = ?";
            $params[] = $_GET['liga'];
        }
        
        if (!empty($_GET['equipo'])) {
            $query .= " AND p.equipo LIKE ?";
            $params[] = '%' . $_GET['equipo'] . '%';
        }
        
        if (!empty($_GET['categoria'])) {
            $query .= " AND p.categoria = ?";
            $params[] = $_GET['categoria'];
        }
        
        // Ordenamiento
        $orden = $_GET['orden'] ?? 'created_at_desc';
        switch ($orden) {
            case 'precio_asc':
                $query .= " ORDER BY p.precio ASC";
                break;
            case 'precio_desc':
                $query .= " ORDER BY p.precio DESC";
                break;
            case 'nombre_asc':
                $query .= " ORDER BY p.equipo ASC";
                break;
            case 'created_at_desc':
            default:
                $query .= " ORDER BY p.created_at DESC";
                break;
        }
        
        // Paginación
        $query .= " LIMIT ? OFFSET ?";
        $params[] = $limit;
        $params[] = $offset;
        
        $stmt = $db->prepare($query);
        $stmt->execute($params);
        $productos = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Agregar talles a cada producto
        foreach ($productos as &$producto) {
            $tallesQuery = "SELECT talle, stock FROM producto_talles WHERE producto_id = ?";
            $tallesStmt = $db->prepare($tallesQuery);
            $tallesStmt->execute([$producto['id']]);
            $producto['talles'] = $tallesStmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Agregar alias 'tipo' para compatibilidad
            $producto['tipo'] = $producto['categoria'];
        }
        
        // Contar total de productos
        $countQuery = "SELECT COUNT(*) as total FROM productos p WHERE 1=1";
        $countParams = [];
        
        if (!empty($_GET['liga'])) {
            $countQuery .= " AND p.liga = ?";
            $countParams[] = $_GET['liga'];
        }
        
        if (!empty($_GET['equipo'])) {
            $countQuery .= " AND p.equipo LIKE ?";
            $countParams[] = '%' . $_GET['equipo'] . '%';
        }
        
        if (!empty($_GET['categoria'])) {
            $countQuery .= " AND p.categoria = ?";
            $countParams[] = $_GET['categoria'];
        }
        
        $countStmt = $db->prepare($countQuery);
        $countStmt->execute($countParams);
        $total = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];
        
        Response::success([
            'productos' => $productos,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => (int)$total,
                'pages' => ceil($total / $limit)
            ]
        ]);
        
    } catch (Exception $e) {
        error_log("Error en ProductoController::index: " . $e->getMessage());
        Response::serverError('Error al obtener productos: ' . $e->getMessage());
    }
}

public function show($id) {
    try {
        $db = Database::getInstance()->getConnection();
        
        // Obtener producto con imagen principal
        $query = "SELECT p.*,
                  (SELECT url FROM imagenes WHERE producto_id = p.id ORDER BY orden LIMIT 1) as imagen_principal
                  FROM productos p
                  WHERE p.id = ?";
        
        $stmt = $db->prepare($query);
        $stmt->execute([$id]);
        $producto = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$producto) {
            Response::notFound('Producto no encontrado');
            return;
        }
        
        // Agregar alias 'tipo' para compatibilidad
        $producto['tipo'] = $producto['categoria'];
        
        // Obtener todas las imágenes
        $imgQuery = "SELECT * FROM imagenes WHERE producto_id = ? ORDER BY orden";
        $imgStmt = $db->prepare($imgQuery);
        $imgStmt->execute([$id]);
        $producto['imagenes'] = $imgStmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Obtener talles
        $tallesQuery = "SELECT talle, stock FROM producto_talles WHERE producto_id = ?";
        $tallesStmt = $db->prepare($tallesQuery);
        $tallesStmt->execute([$id]);
        $producto['talles'] = $tallesStmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Log para debugging
        error_log("Producto ID $id - imagen_principal: " . ($producto['imagen_principal'] ?? 'NULL'));
        
        Response::success($producto);
        
    } catch (Exception $e) {
        error_log("Error en ProductoController::show: " . $e->getMessage());
        Response::serverError('Error al obtener producto: ' . $e->getMessage());
    }
}

    public function store() {
        try {
            $data = json_decode(file_get_contents('php://input'), true);

            // Validar datos
            $errors = Validator::validate($data, [
                'nombre' => [
                    'required' => 'Nombre del producto'
                ],
                'equipo' => [
                    'required' => 'Equipo'
                ],
                'pais' => [
                    'required' => 'País'
                ],
                'liga' => [
                    'required' => 'Liga'
                ],
                'categoria' => [
                    'required' => 'Categoría',
                    'inArray' => [
                        'array' => ['local', 'visitante', 'tercera'],
                        'name' => 'Categoría'
                    ]
                ],
                'temporada' => [
                    'required' => 'Temporada'
                ],
                'color_principal' => [
                    'required' => 'Color principal'
                ],
                'precio' => [
                    'required' => 'Precio',
                    'numeric' => 'Precio',
                    'min' => [
                        'min' => 0,
                        'name' => 'Precio'
                    ]
                ]
            ]);

            if ($errors) {
                Response::error('Datos inválidos', 422, $errors);
            }

            // Sanitizar datos
            $data = Validator::sanitize($data);

            $producto = $this->model->create($data);
            Response::created($producto, 'Producto creado exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al crear producto: ' . $e->getMessage());
        }
    }

    public function update($id) {
        try {
            // Verificar que existe
            $productoExistente = $this->model->getById($id);
            if (!$productoExistente) {
                Response::notFound('Producto no encontrado');
            }

            $data = json_decode(file_get_contents('php://input'), true);

            // Validar datos
            $errors = Validator::validate($data, [
                'nombre' => [
                    'required' => 'Nombre del producto'
                ],
                'equipo' => [
                    'required' => 'Equipo'
                ],
                'pais' => [
                    'required' => 'País'
                ],
                'liga' => [
                    'required' => 'Liga'
                ],
                'categoria' => [
                    'required' => 'Categoría',
                    'inArray' => [
                        'array' => ['local', 'visitante', 'tercera'],
                        'name' => 'Categoría'
                    ]
                ],
                'temporada' => [
                    'required' => 'Temporada'
                ],
                'color_principal' => [
                    'required' => 'Color principal'
                ],
                'precio' => [
                    'required' => 'Precio',
                    'numeric' => 'Precio',
                    'min' => [
                        'min' => 0,
                        'name' => 'Precio'
                    ]
                ]
            ]);

            if ($errors) {
                Response::error('Datos inválidos', 422, $errors);
            }

            // Sanitizar datos
            $data = Validator::sanitize($data);

            $this->model->update($id, $data);
            $producto = $this->model->getById($id);
            
            Response::success($producto, 'Producto actualizado exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al actualizar producto: ' . $e->getMessage());
        }
    }

    public function destroy($id) {
        try {
            $producto = $this->model->getById($id);
            if (!$producto) {
                Response::notFound('Producto no encontrado');
            }

            $this->model->delete($id);
            Response::success(null, 'Producto eliminado exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al eliminar producto: ' . $e->getMessage());
        }
    }
}