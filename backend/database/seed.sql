INSERT INTO imagenes (producto_id, url, orden)
SELECT id, CONCAT('https://placehold.co/800x800/0052CC/FFFF00?text=', REPLACE(equipo, ' ', '+')), 1
FROM productos;

INSERT INTO imagenes (producto_id, url, orden)
SELECT id, CONCAT('https://placehold.co/800x800/FFFFFF/000000?text=', REPLACE(equipo, ' ', '+'), '+Back'), 2
FROM productos;
```