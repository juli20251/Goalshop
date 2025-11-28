<?php

$router->group(['prefix' => 'api'], function($router) {
    // Favoritos
    $router->get('/favoritos', 'FavoritoController@index');
    $router->post('/favoritos', 'FavoritoController@store');
    $router->delete('/favoritos/{id}', 'FavoritoController@destroy');
    $router->get('/favoritos/check/{id}', 'FavoritoController@check');

    // Productos
    $router->get('/productos', 'ProductoController@index');
    
    // Pedidos (NUEVO) - IMPORTANTE: mis-pedidos debe ir ANTES de {id}
    $router->post('/pedidos', 'PedidoController@store');
    $router->get('/mis-pedidos', 'PedidoController@misPedidos');
    $router->get('/pedidos/{id}', 'PedidoController@show');
    $router->put('/pedidos/{id}/cancelar', 'PedidoController@cancelar');
    $router->put('/pedidos/{id}/estado', 'PedidoController@updateEstado');
});