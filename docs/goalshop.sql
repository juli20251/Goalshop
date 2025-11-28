-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 17-11-2025 a las 21:05:48
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `goalshop`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `imagenes`
--

CREATE TABLE `imagenes` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `url` text NOT NULL,
  `orden` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `imagenes`
--

INSERT INTO `imagenes` (`id`, `producto_id`, `url`, `orden`) VALUES
(88, 1, 'uploads/productos/boca.webp', 1),
(89, 2, 'uploads/productos/river.webp', 1),
(90, 3, 'uploads/productos/racing.jpg', 1),
(92, 5, 'uploads/productos/sanlorenzo.webp', 1),
(93, 6, 'uploads/productos/realmadrid.webp', 1),
(94, 7, 'uploads/productos/barcelona.webp', 1),
(95, 8, 'uploads/productos/atletico.jpg', 1),
(96, 11, 'uploads/productos/united.webp', 1),
(97, 12, 'uploads/productos/liverpool.webp', 1),
(98, 13, 'uploads/productos/city.webp', 1),
(99, 14, 'uploads/productos/chelsea.webp', 1),
(100, 15, 'uploads/productos/arsenal.jpg', 1),
(101, 16, 'uploads/productos/juventus.webp', 1),
(102, 17, 'uploads/productos/inter.jpeg', 1),
(103, 18, 'uploads/productos/milan.webp', 1),
(104, 19, 'uploads/productos/flamengo.webp', 1),
(105, 20, 'uploads/productos/palmeiras.webp', 1),
(106, 21, 'uploads/productos/argentina.webp', 1),
(107, 22, 'uploads/productos/brasil.webp', 1),
(108, 23, 'uploads/productos/españa.webp', 1),
(109, 24, 'uploads/productos/francia.webp', 1),
(110, 25, 'uploads/productos/inglaterra.webp', 1),
(111, 9, 'uploads/productos/realmadridvisitante.webp', 1),
(112, 10, 'uploads/productos/barcelonavisitante.webp', 1),
(120, 4, 'uploads/productos/independiente.webp', 1),
(121, 34, 'uploads/productos/InterMiami.jpg', 1),
(122, 33, 'uploads/productos/Fiorentina.webp', 1),
(123, 32, 'uploads/productos/platense.webp', 1),
(124, 31, 'uploads/productos/america.webp', 1),
(125, 30, 'uploads/productos/psg.jpg', 1),
(126, 29, 'uploads/productos/peñarol.webp', 1),
(127, 28, 'uploads/productos/ajax.webp', 1),
(128, 27, 'uploads/productos/benfica.jpg', 1),
(129, 27, 'uploads/productos/benfica.webp', 1),
(130, 26, 'uploads/productos/bayern.jpg', 1),
(131, 8, 'http://localhost/GoalShop/backend/public/atletico.jpg', 1),
(132, 8, 'http://localhost/GoalShop/backend/public/atletico.jpg', 1),
(133, 8, 'http://localhost/GoalShop/backend/public/atletico.jpg', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `telefono` varchar(50) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `ciudad` varchar(100) DEFAULT NULL,
  `provincia` varchar(100) DEFAULT NULL,
  `codigo_postal` varchar(20) DEFAULT NULL,
  `notas` text DEFAULT NULL,
  `total` decimal(10,2) NOT NULL,
  `costo_envio` decimal(10,2) DEFAULT 0.00,
  `estado` enum('pendiente','pagado','cancelado','enviado') DEFAULT 'pendiente',
  `metodo_pago` enum('mercadopago','whatsapp') DEFAULT 'mercadopago',
  `mp_payment_id` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `usuario_id`, `email`, `nombre`, `telefono`, `direccion`, `ciudad`, `provincia`, `codigo_postal`, `notas`, `total`, `costo_envio`, `estado`, `metodo_pago`, `mp_payment_id`, `created_at`, `updated_at`) VALUES
(1, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdads', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:21:36', '2025-11-17 16:21:36'),
(2, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'asdsda', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:37:12', '2025-11-17 16:37:12'),
(3, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'asdsda', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:37:29', '2025-11-17 16:37:29'),
(4, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdads', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:52:01', '2025-11-17 16:52:01'),
(5, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdads', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:52:04', '2025-11-17 16:52:04'),
(6, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdads', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:52:04', '2025-11-17 16:52:04'),
(7, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdads', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:52:04', '2025-11-17 16:52:04'),
(8, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdads', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 16:52:04', '2025-11-17 16:52:04'),
(9, NULL, 'juliplay708@gmail.com', 'Julian waszczuk ', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'saddssda', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 17:05:24', '2025-11-17 17:05:24'),
(10, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'adasads', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 17:10:10', '2025-11-17 17:10:10'),
(11, NULL, 'ChechoBarregood@gmail.com', 'Laura', '+54 9 11 1234-5678', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdadsaasd', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 17:17:08', '2025-11-17 17:17:08'),
(12, NULL, 'juliplay708@gmail.com', 'Laura', '+54 9 11 1234-5678', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'saddas', 33999.99, 0.00, 'pendiente', 'mercadopago', NULL, '2025-11-17 17:22:58', '2025-11-17 17:22:58'),
(13, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sadads', 33999.99, 0.00, 'pendiente', '', NULL, '2025-11-17 18:02:25', '2025-11-17 18:02:25'),
(14, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sadasd', 33999.99, 0.00, 'pendiente', '', NULL, '2025-11-17 18:09:59', '2025-11-17 18:09:59'),
(15, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'dadasads', 33999.99, 0.00, 'pendiente', '', NULL, '2025-11-17 18:10:29', '2025-11-17 18:10:29'),
(16, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'asdsa', 33999.99, 0.00, 'pendiente', '', NULL, '2025-11-17 18:16:55', '2025-11-17 18:16:55'),
(17, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sadas', 25000.99, 0.00, 'pendiente', '', NULL, '2025-11-17 18:20:07', '2025-11-17 18:20:07'),
(18, NULL, 'juliplay708@gmail.com', 'Miguel', '1164631719', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'adads', 33999.99, 0.00, 'pendiente', '', NULL, '2025-11-17 18:23:46', '2025-11-17 18:23:46'),
(19, NULL, 'juliplay708@gmail.com', 'Miguel', '+54 9 11 1234-56781', 'Provincia De Buenos Aires 808', 'Tortuguitas', 'Buenos Aires', '1667', 'sdadsa', 33999.99, 0.00, 'pendiente', '', NULL, '2025-11-17 18:28:37', '2025-11-17 18:28:37');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedido_items`
--

CREATE TABLE `pedido_items` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `talle` varchar(10) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `pedido_items`
--

INSERT INTO `pedido_items` (`id`, `pedido_id`, `producto_id`, `talle`, `cantidad`, `precio_unitario`) VALUES
(1, 1, 34, 'L', 1, 33999.99),
(2, 2, 34, 'L', 1, 33999.99),
(3, 3, 34, 'L', 1, 33999.99),
(4, 4, 34, 'L', 1, 33999.99),
(5, 5, 34, 'L', 1, 33999.99),
(6, 6, 34, 'L', 1, 33999.99),
(7, 7, 34, 'L', 1, 33999.99),
(8, 8, 34, 'L', 1, 33999.99),
(9, 9, 34, 'L', 1, 33999.99),
(10, 10, 34, 'L', 1, 33999.99),
(11, 11, 34, 'M', 1, 33999.99),
(12, 12, 34, 'M', 1, 33999.99),
(13, 13, 34, 'M', 1, 33999.99),
(14, 14, 34, 'M', 1, 33999.99),
(15, 15, 34, 'M', 1, 33999.99),
(16, 16, 34, 'M', 1, 33999.99),
(17, 17, 27, 'L', 1, 25000.99),
(18, 18, 34, 'M', 1, 33999.99),
(19, 19, 34, 'M', 1, 33999.99);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `equipo` varchar(255) NOT NULL,
  `pais` varchar(100) NOT NULL,
  `liga` varchar(100) NOT NULL,
  `categoria` enum('local','visitante','tercera') NOT NULL,
  `temporada` varchar(20) NOT NULL,
  `color_principal` varchar(50) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `stock` int(11) DEFAULT 0,
  `descripcion` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `equipo`, `pais`, `liga`, `categoria`, `temporada`, `color_principal`, `precio`, `stock`, `descripcion`, `created_at`, `updated_at`) VALUES
(1, 'Camiseta Boca Juniors', 'Boca Juniors', 'Argentina', 'Liga Profesional', 'local', '2024/25', 'azul+amarillo', 25999.99, 50, 'Camiseta oficial de Boca Juniors, temporada 2024/25. Incluye escudo bordado y patrocinadores oficiales.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(2, 'Camiseta River Plate', 'River Plate', 'Argentina', 'Liga Profesional', 'local', '2024/25', 'blanco+rojo', 25999.99, 45, 'Camiseta oficial de River Plate con la clásica banda roja. Temporada 2024/25.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(3, 'Camiseta Racing Club', 'Racing Club', 'Argentina', 'Liga Profesional', 'local', '2024/25', 'azul+blanco', 23999.99, 30, 'Camiseta de Racing Club con las tradicionales franjas celestes y blancas.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(4, 'Camiseta Independiente', 'Independiente', 'Argentina', 'Liga Profesional', 'local', '2024/25', 'rojo', 23999.99, 35, 'El clásico rojo del Rey de Copas. Camiseta oficial temporada 2024/25.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(5, 'Camiseta San Lorenzo', 'San Lorenzo', 'Argentina', 'Liga Profesional', 'local', '2024/25', 'azul+rojo', 22999.99, 28, 'Camiseta oficial de San Lorenzo con franjas azulgrana.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(6, 'Camiseta Real Madrid', 'Real Madrid', 'España', 'LaLiga', 'local', '2024/25', 'blanco', 29999.99, 60, 'Camiseta blanca del Real Madrid, el equipo más laureado de Europa.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(7, 'Camiseta Barcelona', 'FC Barcelona', 'España', 'LaLiga', 'local', '2024/25', 'azul+rojo', 29999.99, 55, 'Camiseta azulgrana del FC Barcelona con diseño tradicional.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(8, 'Camiseta Atlético Madrid', 'Atlético Madrid', 'España', 'LaLiga', 'local', '2024/25', 'rojo+blanco', 27999.99, 40, 'Las icónicas franjas rojiblancos del Atlético de Madrid.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(9, 'Camiseta Real Madrid Visitante', 'Real Madrid', 'España', 'LaLiga', 'visitante', '2024/25', 'naranja', 29999.99, 35, 'Camiseta negra visitante del Real Madrid, edición especial.', '2025-11-14 21:00:14', '2025-11-17 04:37:35'),
(10, 'Camiseta Barcelona Visitante', 'FC Barcelona', 'España', 'LaLiga', 'visitante', '2024/25', 'amarillo', 29999.99, 30, 'Camiseta amarilla visitante del Barcelona.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(11, 'Camiseta Manchester United', 'Manchester United', 'Inglaterra', 'Premier League', 'local', '2024/25', 'rojo', 31999.99, 50, 'El icónico rojo del Manchester United. Temporada 2024/25.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(12, 'Camiseta Liverpool', 'Liverpool FC', 'Inglaterra', 'Premier League', 'local', '2024/25', 'rojo', 31999.99, 48, 'You\'ll Never Walk Alone. Camiseta roja del Liverpool FC.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(13, 'Camiseta Manchester City', 'Manchester City', 'Inglaterra', 'Premier League', 'local', '2024/25', 'celeste', 31999.99, 45, 'Camiseta celeste del Manchester City, actual campeón.', '2025-11-14 21:00:14', '2025-11-17 04:41:59'),
(14, 'Camiseta Chelsea', 'Chelsea FC', 'Inglaterra', 'Premier League', 'local', '2024/25', 'azul', 30999.99, 42, 'El azul característico del Chelsea FC.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(15, 'Camiseta Arsenal', 'Arsenal FC', 'Inglaterra', 'Premier League', 'local', '2024/25', 'rojo+blanco', 30999.99, 40, 'Camiseta roja con detalles blancos del Arsenal.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(16, 'Camiseta Juventus', 'Juventus', 'Italia', 'Serie A', 'local', '2024/25', 'blanco+negro', 28999.99, 38, 'Las clásicas franjas blanquinegras de la Vecchia Signora.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(17, 'Camiseta Inter de Milán', 'Inter', 'Italia', 'Serie A', 'local', '2024/25', 'azul+negro', 28999.99, 36, 'Franjas nerazzurre del Inter de Milán.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(18, 'Camiseta AC Milan', 'AC Milan', 'Italia', 'Serie A', 'local', '2024/25', 'rojo+negro', 28999.99, 35, 'Franjas rossonere del AC Milan, siete veces campeón de Europa.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(19, 'Camiseta Flamengo', 'Flamengo', 'Brasil', 'Brasileirão', 'local', '2024', 'rojo+negro', 24999.99, 44, 'Manto sagrado del Flamengo, el equipo más popular de Brasil.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(20, 'Camiseta Palmeiras', 'Palmeiras', 'Brasil', 'Brasileirão', 'local', '2024', 'verde', 24999.99, 40, 'El verde del Verdão, actual campeón de Brasil.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(21, 'Camiseta Argentina', 'Selección Argentina', 'Argentina', 'Selecciones', 'local', '2024', 'azul+blanco', 32999.99, 70, 'Camiseta de la Selección Argentina, campeona del mundo 2022.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(22, 'Camiseta Brasil', 'Selección Brasil', 'Brasil', 'Selecciones', 'local', '2024', 'amarillo+verde', 32999.99, 65, 'La icónica canarinha de la selección brasileña.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(23, 'Camiseta España', 'Selección España', 'España', 'Selecciones', 'local', '2024', 'rojo', 32999.99, 55, 'La Roja española, campeona de Europa 2024.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(24, 'Camiseta Francia', 'Selección Francia', 'Francia', 'Selecciones', 'local', '2024', 'azul', 32999.99, 50, 'Les Bleus, selección campeona del mundo 2018.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(25, 'Camiseta Inglaterra', 'Selección Inglaterra', 'Inglaterra', 'Selecciones', 'local', '2024', 'blanco', 32999.99, 48, 'Camiseta blanca de la selección inglesa, los Three Lions.', '2025-11-14 21:00:14', '2025-11-14 21:00:14'),
(26, 'Camiseta Bayern Munich ', 'Bayern Munich', 'Alemania', 'Bundesliga', 'local', '2024/2025', 'rojo+blanco', 31999.99, 30, 'La maquina que ningun equipo quiere cruzarse!', '2025-11-17 00:53:35', '2025-11-17 00:53:35'),
(27, 'Camiseta Benfica', 'Benfica', 'Portugal', 'Primeira Liga', 'local', '2024/2025', 'rojo', 25000.99, 4, 'elegancia en rojo, espíritu ganador en cada costura. Ideal para hinchas que viven el fútbol con pasión y estilo', '2025-11-17 00:56:26', '2025-11-17 00:56:26'),
(28, 'Camiseta Ajax', 'Ajax', 'Holanda', 'Eredivisie', 'local', '2024/2025', 'rojo', 25000.99, 12, 'El mas grande de Holanda esta en GoalShop!', '2025-11-17 04:24:50', '2025-11-17 04:30:22'),
(29, 'Camiseta Peñarol', 'Peñarol', 'Uruguay', 'AUF Uruguaya', 'local', '2025', 'negro+amarillo', 28000.99, 2, 'El Manya presente!', '2025-11-17 04:28:29', '2025-11-17 04:28:29'),
(30, 'Camiseta Paris Saint Germain', 'Paris Saint Germain', 'Francia', 'Ligue 1', 'local', '2024/2025', 'azul', 33999.99, 1, 'El ultimo campeon de la Champions League!', '2025-11-17 04:31:59', '2025-11-17 04:31:59'),
(31, 'Camiseta América', 'America', 'Mexico', 'Liga MX', 'local', '2025', 'amarillo', 28000.99, 14, 'Las Águilas volando por el campo con su flamante camiseta!', '2025-11-17 04:33:49', '2025-11-17 04:33:49'),
(32, 'Camiseta Platense', 'Platense', 'Argentina', 'Liga Profesional', 'tercera', '2025', 'beige', 29000.99, 2, 'La camiseta del ultimo campeón del futbol argentino, de la mano de Geronimo Benavidez!', '2025-11-17 04:36:25', '2025-11-17 04:36:25'),
(33, 'Camiseta Fiorentina', 'Fiorentina', 'Italia', 'Serie A', 'local', '2024/2025', 'violeta', 31999.99, 6, 'El clásico violeta que representa arte, historia y fútbol italiano. Perfecta para hinchas con identidad y estilo único', '2025-11-17 04:41:05', '2025-11-17 04:41:05'),
(34, 'Camiseta Inter Miami ', 'Inter Miami', 'Estados Unidos', 'Liga MLS', 'local', '2024/2025', 'rosa', 33999.99, 2, 'Camiseta del 10 argentino, Lionel Andres Messi', '2025-11-17 04:42:57', '2025-11-17 14:06:17');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `producto_talles`
--

CREATE TABLE `producto_talles` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `talle` varchar(10) NOT NULL,
  `stock` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `producto_talles`
--

INSERT INTO `producto_talles` (`id`, `producto_id`, `talle`, `stock`) VALUES
(1, 1, 'S', 10),
(2, 2, 'S', 9),
(3, 3, 'S', 6),
(4, 4, 'S', 7),
(5, 5, 'S', 5),
(6, 6, 'S', 12),
(7, 7, 'S', 11),
(8, 8, 'S', 8),
(9, 9, 'S', 7),
(10, 10, 'S', 6),
(11, 11, 'S', 10),
(12, 12, 'S', 9),
(13, 13, 'S', 9),
(14, 14, 'S', 8),
(15, 15, 'S', 8),
(16, 16, 'S', 7),
(17, 17, 'S', 7),
(18, 18, 'S', 7),
(19, 19, 'S', 8),
(20, 20, 'S', 8),
(21, 21, 'S', 14),
(22, 22, 'S', 13),
(23, 23, 'S', 11),
(24, 24, 'S', 10),
(25, 25, 'S', 9),
(32, 1, 'M', 17),
(33, 2, 'M', 15),
(34, 3, 'M', 10),
(35, 4, 'M', 12),
(36, 5, 'M', 9),
(37, 6, 'M', 21),
(38, 7, 'M', 19),
(39, 8, 'M', 14),
(40, 9, 'M', 12),
(41, 10, 'M', 10),
(42, 11, 'M', 17),
(43, 12, 'M', 16),
(44, 13, 'M', 15),
(45, 14, 'M', 14),
(46, 15, 'M', 14),
(47, 16, 'M', 13),
(48, 17, 'M', 12),
(49, 18, 'M', 12),
(50, 19, 'M', 15),
(51, 20, 'M', 14),
(52, 21, 'M', 24),
(53, 22, 'M', 22),
(54, 23, 'M', 19),
(55, 24, 'M', 17),
(56, 25, 'M', 16),
(63, 1, 'L', 15),
(64, 2, 'L', 13),
(65, 3, 'L', 9),
(66, 4, 'L', 10),
(67, 5, 'L', 8),
(68, 6, 'L', 18),
(69, 7, 'L', 16),
(70, 8, 'L', 12),
(71, 9, 'L', 10),
(72, 10, 'L', 9),
(73, 11, 'L', 15),
(74, 12, 'L', 14),
(75, 13, 'L', 13),
(76, 14, 'L', 12),
(77, 15, 'L', 12),
(78, 16, 'L', 11),
(79, 17, 'L', 10),
(80, 18, 'L', 10),
(81, 19, 'L', 13),
(82, 20, 'L', 12),
(83, 21, 'L', 21),
(84, 22, 'L', 19),
(85, 23, 'L', 16),
(86, 24, 'L', 15),
(87, 25, 'L', 14),
(94, 1, 'XL', 7),
(95, 2, 'XL', 6),
(96, 3, 'XL', 4),
(97, 4, 'XL', 5),
(98, 5, 'XL', 4),
(99, 6, 'XL', 9),
(100, 7, 'XL', 8),
(101, 8, 'XL', 6),
(102, 9, 'XL', 5),
(103, 10, 'XL', 4),
(104, 11, 'XL', 7),
(105, 12, 'XL', 7),
(106, 13, 'XL', 6),
(107, 14, 'XL', 6),
(108, 15, 'XL', 6),
(109, 16, 'XL', 5),
(110, 17, 'XL', 5),
(111, 18, 'XL', 5),
(112, 19, 'XL', 6),
(113, 20, 'XL', 6),
(114, 21, 'XL', 10),
(115, 22, 'XL', 9),
(116, 23, 'XL', 8),
(117, 24, 'XL', 7),
(118, 25, 'XL', 7),
(119, 26, 'S', 10),
(120, 26, 'M', 10),
(121, 26, 'L', 10),
(122, 26, 'XL', 10),
(123, 27, 'S', 10),
(124, 27, 'M', 10),
(125, 27, 'L', 9),
(126, 27, 'XL', 10),
(127, 28, 'S', 10),
(128, 28, 'M', 10),
(129, 28, 'L', 10),
(130, 28, 'XL', 10),
(131, 29, 'S', 10),
(132, 29, 'M', 10),
(133, 29, 'L', 10),
(134, 29, 'XL', 10),
(135, 30, 'S', 10),
(136, 30, 'M', 10),
(137, 30, 'L', 10),
(138, 30, 'XL', 10),
(139, 31, 'S', 10),
(140, 31, 'M', 10),
(141, 31, 'L', 10),
(142, 31, 'XL', 10),
(143, 33, 'S', 10),
(144, 33, 'M', 10),
(145, 33, 'L', 10),
(146, 33, 'XL', 10),
(147, 34, 'S', 10),
(148, 34, 'M', 2),
(149, 34, 'L', 0),
(150, 34, 'XL', 10),
(151, 32, 'S', 10),
(152, 32, 'M', 10),
(153, 32, 'L', 10),
(154, 32, 'XL', 10);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `rol` enum('admin','editor') DEFAULT 'editor',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `last_login` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `email`, `password_hash`, `rol`, `created_at`, `last_login`) VALUES
(1, 'admin@goalshop.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '2025-11-14 20:50:21', NULL);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `imagenes`
--
ALTER TABLE `imagenes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_producto` (`producto_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `idx_estado` (`estado`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Indices de la tabla `pedido_items`
--
ALTER TABLE `pedido_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedido_id` (`pedido_id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_equipo` (`equipo`),
  ADD KEY `idx_pais` (`pais`),
  ADD KEY `idx_liga` (`liga`),
  ADD KEY `idx_categoria` (`categoria`),
  ADD KEY `idx_precio` (`precio`);

--
-- Indices de la tabla `producto_talles`
--
ALTER TABLE `producto_talles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_producto_talle` (`producto_id`,`talle`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `imagenes`
--
ALTER TABLE `imagenes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=134;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT de la tabla `pedido_items`
--
ALTER TABLE `pedido_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT de la tabla `producto_talles`
--
ALTER TABLE `producto_talles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=155;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `imagenes`
--
ALTER TABLE `imagenes`
  ADD CONSTRAINT `imagenes_ibfk_1` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL;

--
-- Filtros para la tabla `pedido_items`
--
ALTER TABLE `pedido_items`
  ADD CONSTRAINT `pedido_items_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `pedido_items_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);

--
-- Filtros para la tabla `producto_talles`
--
ALTER TABLE `producto_talles`
  ADD CONSTRAINT `producto_talles_ibfk_1` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
