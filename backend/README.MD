GoalShop - Backend API
Backend API REST para el ecommerce de camisetas de fútbol GoalShop. Desarrollado en PHP nativo con arquitectura por capas.
🚀 Tecnologías

PHP 7.4+
MySQL 5.7+ / MariaDB
PDO para base de datos
Sesiones PHP para autenticación
Apache con mod_rewrite

📋 Requisitos

XAMPP / WAMP / MAMP
PHP 7.4 o superior
MySQL 5.7 o superior
Apache con mod_rewrite activado
phpMyAdmin (opcional, para gestionar BD)

🛠 Instalación
1. Clonar o copiar el proyecto
bashcd C:/xampp/htdocs/
mkdir goalshop
cd goalshop
# Copiar archivos del backend aquí
2. Configurar base de datos
Opción A - Desde phpMyAdmin:

Abrir phpMyAdmin: http://localhost/phpmyadmin
Crear nueva base de datos: goalshop
Importar database/schema.sql
Importar database/seed.sql

Opción B - Desde terminal:
bashmysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
3. Configurar variables de entorno
bashcp .env.example .env
Editar .env con tus valores:
envDB_HOST=localhost
DB_NAME=goalshop
DB_USER=root
DB_PASS=tu_password
FRONTEND_URL=http://localhost:5173
4. Configurar permisos
bash# Windows (desde carpeta del proyecto)
mkdir public\uploads\productos

# Linux/Mac
chmod -R 777 public/uploads
5. Configurar Apache
El proyecto debe estar en una subcarpeta de htdocs:
C:/xampp/htdocs/goalshop/backend/
Si usas un virtual host, apuntar a la carpeta public:
apache<VirtualHost *:80>
    DocumentRoot "C:/xampp/htdocs/goalshop/backend/public"
    ServerName goalshop-api.local
</VirtualHost>
🎯 Uso
Iniciar servidor

Iniciar Apache y MySQL desde XAMPP
Acceder a la API: http://localhost/goalshop/backend/public

Credenciales de administrador
Email: admin@goalshop.com
Password: Admin123!
📡 Endpoints de la API
Base URL
http://localhost/goalshop/backend/public/api
Productos
MétodoEndpointAuthDescripciónGET/productosNoListar productos con filtrosGET/productos/:idNoVer detalle de productoPOST/productosSíCrear productoPUT/productos/:idSíActualizar productoDELETE/productos/:idSíEliminar producto
Ejemplo de filtros:
GET /productos?pais=Argentina&liga=Liga%20Profesional&precioMin=20000&precioMax=30000&orden=precio_asc
Filtros disponibles:

query: Búsqueda de texto
pais: Filtrar por país
liga: Filtrar por liga
categoria: local, visitante, tercera
color: Filtrar por color
precioMin: Precio mínimo
precioMax: Precio máximo
orden: precio_asc, precio_desc, nombre_asc, created_at_desc
page: Número de página (default: 1)
limit: Items por página (default: 20)

Autenticación
MétodoEndpointDescripciónPOST/auth/loginIniciar sesiónPOST/auth/logoutCerrar sesiónGET/auth/meObtener usuario actual
Login request:
json{
  "email": "admin@goalshop.com",
  "password": "Admin123!"
}
Pedidos
MétodoEndpointAuthDescripciónGET/pedidosSíListar pedidosGET/pedidos/:idSíVer detalle de pedidoPOST/pedidosNoCrear pedidoPUT/pedidos/:id/estadoSíActualizar estadoDELETE/pedidos/:idSíEliminar pedido
Crear pedido request:
json{
  "email": "cliente@example.com",
  "nombre": "Juan Pérez",
  "telefono": "+54911234567",
  "total": 25999.99,
  "metodo_pago": "mercadopago",
  "items": [
    {
      "producto_id": 1,
      "talle": "M",
      "cantidad": 1,
      "precio_unitario": 25999.99
    }
  ]
}
Imágenes
MétodoEndpointAuthDescripciónPOST/productos/:id/imagenesSíSubir imagenGET/productos/:id/imagenesNoListar imágenesPUT/productos/:id/imagenes/ordenSíActualizar ordenDELETE/imagenes/:idSíEliminar imagen
Subir imagen (multipart/form-data):
POST /productos/1/imagenes
Content-Type: multipart/form-data

imagen: [archivo]
🗄 Estructura de la base de datos
Tabla: productos

id (PK)
nombre
equipo
pais
liga
categoria (local, visitante, tercera)
temporada
color_principal
precio
stock
descripcion
created_at
updated_at

Tabla: producto_talles

id (PK)
producto_id (FK)
talle
stock

Tabla: imagenes

id (PK)
producto_id (FK)
url
orden

Tabla: usuarios

id (PK)
email
password_hash
rol (admin, editor)
created_at
last_login

Tabla: pedidos

id (PK)
usuario_id (FK, nullable)
email
nombre
telefono
total
estado (pendiente, pagado, cancelado, enviado)
metodo_pago (mercadopago, whatsapp)
mp_payment_id
created_at
updated_at

Tabla: pedido_items

id (PK)
pedido_id (FK)
producto_id (FK)
talle
cantidad
precio_unitario

🔒 Seguridad

Todas las queries usan prepared statements (PDO)
Passwords hasheados con bcrypt
Sesiones con cookies HttpOnly
CSRF tokens (implementar en frontend)
Sanitización de inputs
Rate limiting recomendado para producción

🧪 Testing
Probar endpoints con cURL
Login:
bashcurl -X POST http://localhost/goalshop/backend/public/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@goalshop.com","password":"Admin123!"}'
Listar productos:
bashcurl http://localhost/goalshop/backend/public/api/productos
Crear producto (requiere login):
bashcurl -X POST http://localhost/goalshop/backend/public/api/productos \
  -H "Content-Type: application/json" \
  -H "Cookie: PHPSESSID=tu_session_id" \
  -d '{
    "nombre": "Camiseta Test",
    "equipo": "Test FC",
    "pais": "Argentina",
    "liga": "Liga Test",
    "categoria": "local",
    "temporada": "2024/25",
    "color_principal": "azul",
    "precio": 19999.99,
    "stock": 10,
    "descripcion": "Camiseta de prueba"
  }'
📦 Exportar/Importar datos
Exportar base de datos
bashmysqldump -u root -p goalshop > goalshop_backup.sql
Importar base de datos
bashmysql -u root -p goalshop < goalshop_backup.sql
🐛 Troubleshooting
Error: "Base de datos no encontrada"

Verificar que la BD existe: SHOW DATABASES;
Importar schema.sql nuevamente

Error: "Acceso denegado"

Verificar credenciales en .env
Verificar permisos del usuario MySQL

Error: "Sesión no funciona"

Verificar que session_start() se llama correctamente
Verificar permisos de carpeta de sesiones
Limpiar cookies del navegador

Error: "No se pueden subir imágenes"

Verificar permisos: chmod -R 777 public/uploads
Verificar upload_max_filesize en php.ini
Verificar que la carpeta existe

Rutas no funcionan

Verificar mod_rewrite: a2enmod rewrite (Linux)
Verificar que .htaccess está en public/
Verificar AllowOverride All en Apache

🚀 Próximos pasos

Integrar Mercado Pago Checkout
Implementar rate limiting
Agregar logs de auditoría
Agregar tests automatizados
Implementar caché de productos
Agregar compresión de imágenes

📝 Notas

Las imágenes de seed usan placeholders. Reemplazar con imágenes reales.
El password del admin está hasheado con bcrypt (Admin123!)
Las sesiones expiran después de 2 horas de inactividad
Los stocks se descuentan automáticamente al crear pedidos

🤝 Integración con Frontend
El frontend debe:

Enviar credenciales a /api/auth/login
Guardar el session cookie para requests autenticados
Incluir el cookie en cada request que requiera auth
Manejar errores 401 (no autenticado) y 403 (sin permisos)

📄 Licencia
Proyecto educativo - GoalShop 2025