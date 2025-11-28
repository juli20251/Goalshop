<?php
// controllers/FavoritoController.php

require_once __DIR__ . '/../models/Favorito.php';
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../utils/Auth.php';

class FavoritoController {
    private $model;

    public function __construct() {
        $this->model = new Favorito();
    }

    // Obtener favoritos del usuario autenticado
    public function index() {
        try {
            $userId = Auth::getUserId();
            if (!$userId) {
                Response::unauthorized('Debes iniciar sesión');
                return;
            }

            $favoritos = $this->model->getByUserId($userId);
            Response::success($favoritos);
        } catch (Exception $e) {
            error_log("Error al obtener favoritos: " . $e->getMessage());
            Response::serverError('Error al obtener favoritos: ' . $e->getMessage());
        }
    }

    // Agregar a favoritos
    public function store() {
        try {
            $userId = Auth::getUserId();
            if (!$userId) {
                Response::unauthorized('Debes iniciar sesión');
                return;
            }

            $data = json_decode(file_get_contents('php://input'), true);

            if (empty($data['producto_id'])) {
                Response::error('ID del producto requerido', 422);
                return;
            }

            // Verificar que el producto existe
            $db = Database::getInstance()->getConnection();
            $checkQuery = "SELECT id FROM productos WHERE id = ?";
            $checkStmt = $db->prepare($checkQuery);
            $checkStmt->execute([$data['producto_id']]);
            
            if (!$checkStmt->fetch()) {
                Response::notFound('Producto no encontrado');
                return;
            }

            $result = $this->model->add($userId, $data['producto_id']);
            Response::created($result, 'Agregado a favoritos');
        } catch (Exception $e) {
            error_log("Error al agregar favorito: " . $e->getMessage());
            
            if (strpos($e->getMessage(), 'Duplicate') !== false) {
                Response::error('Ya está en favoritos', 409);
            } else {
                Response::serverError('Error al agregar favorito: ' . $e->getMessage());
            }
        }
    }

    // Eliminar de favoritos
    public function destroy($productoId) {
        try {
            $userId = Auth::getUserId();
            if (!$userId) {
                Response::unauthorized('Debes iniciar sesión');
                return;
            }

            $result = $this->model->remove($userId, $productoId);
            
            if ($result) {
                Response::success(null, 'Eliminado de favoritos');
            } else {
                Response::notFound('Favorito no encontrado');
            }
        } catch (Exception $e) {
            error_log("Error al eliminar favorito: " . $e->getMessage());
            Response::serverError('Error al eliminar favorito: ' . $e->getMessage());
        }
    }

    // Verificar si un producto está en favoritos
    public function check($productoId) {
        try {
            $userId = Auth::getUserId();
            if (!$userId) {
                Response::json(['isFavorite' => false]);
                return;
            }

            $isFavorite = $this->model->isFavorite($userId, $productoId);
            Response::json(['isFavorite' => $isFavorite]);
        } catch (Exception $e) {
            error_log("Error al verificar favorito: " . $e->getMessage());
            Response::serverError('Error al verificar favorito: ' . $e->getMessage());
        }
    }
}