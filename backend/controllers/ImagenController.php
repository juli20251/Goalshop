<?php
// controllers/ImagenController.php

require_once __DIR__ . '/../models/Imagen.php';
require_once __DIR__ . '/../models/Producto.php';
require_once __DIR__ . '/../utils/Response.php';

class ImagenController {
    private $model;
    private $productoModel;

    public function __construct() {
        $this->model = new Imagen();
        $this->productoModel = new Producto();
    }

    public function upload($productoId) {
        try {
            // Verificar que el producto existe
            $producto = $this->productoModel->getById($productoId);
            if (!$producto) {
                Response::notFound('Producto no encontrado');
            }

            // Verificar que se subió un archivo
            if (!isset($_FILES['imagen']) || $_FILES['imagen']['error'] !== UPLOAD_ERR_OK) {
                Response::error('No se pudo subir la imagen', 400);
            }

            $file = $_FILES['imagen'];
            
            // Validar tipo de archivo
            $allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            $finfo = finfo_open(FILEINFO_MIME_TYPE);
            $mimeType = finfo_file($finfo, $file['tmp_name']);
            finfo_close($finfo);

            if (!in_array($mimeType, $allowedTypes)) {
                Response::error('Tipo de archivo no permitido. Solo JPG, PNG y WEBP', 400);
            }

            // Validar tamaño (max 5MB)
            $maxSize = 5 * 1024 * 1024;
            if ($file['size'] > $maxSize) {
                Response::error('El archivo es demasiado grande. Máximo 5MB', 400);
            }

            // Generar nombre único
            $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
            $filename = 'producto_' . $productoId . '_' . uniqid() . '.' . $extension;
            
            // Crear directorio si no existe
            $uploadDir = __DIR__ . '/../public/uploads/productos/';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0777, true);
            }

            // Mover archivo
            $filepath = $uploadDir . $filename;
            if (!move_uploaded_file($file['tmp_name'], $filepath)) {
                Response::serverError('Error al guardar la imagen');
            }

            // Guardar en BD
            $url = 'uploads/productos/' . $filename;
            $orden = $this->model->getMaxOrden($productoId) + 1;
            $imagenId = $this->model->create($productoId, $url, $orden);

            Response::created([
                'id' => $imagenId,
                'url' => $url,
                'orden' => $orden
            ], 'Imagen subida exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al subir imagen: ' . $e->getMessage());
        }
    }

    public function destroy($id) {
        try {
            $imagen = $this->model->getById($id);
            if (!$imagen) {
                Response::notFound('Imagen no encontrada');
            }

            $this->model->delete($id);
            Response::success(null, 'Imagen eliminada exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al eliminar imagen: ' . $e->getMessage());
        }
    }

    public function getByProducto($productoId) {
        try {
            $producto = $this->productoModel->getById($productoId);
            if (!$producto) {
                Response::notFound('Producto no encontrado');
            }

            $imagenes = $this->model->getByProductoId($productoId);
            Response::success($imagenes);
        } catch (Exception $e) {
            Response::serverError('Error al obtener imágenes: ' . $e->getMessage());
        }
    }

    public function updateOrden($productoId) {
        try {
            $data = json_decode(file_get_contents('php://input'), true);

            if (empty($data['imagenes']) || !is_array($data['imagenes'])) {
                Response::error('Datos inválidos', 422);
            }

            // Actualizar orden de cada imagen
            foreach ($data['imagenes'] as $imagen) {
                if (isset($imagen['id']) && isset($imagen['orden'])) {
                    $this->model->update($imagen['id'], ['orden' => $imagen['orden']]);
                }
            }

            Response::success(null, 'Orden actualizado exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al actualizar orden: ' . $e->getMessage());
        }
    }
}