<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tallas.php';

    $producto_tienda = new ProductoTienda();
    $historial = new Historial();
    $modelo_tallas = new Tallas();

    session_start();

    if($_POST['funcion']=='mostrar_tallas'){
        $formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
        $modelo_tallas->mostrar_tallas($id_producto_tienda);
        //var_dump($id_producto_tienda);

        $json = array();
        foreach($modelo_tallas->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'talla'=>$objeto->talla,
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='agregar_talla'){
        $formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

        $talla = $_POST['talla'];
        $pares_disponibles = $_POST['pares_disponibles'];
        $modelo_tallas->agregar_talla($id_producto_tienda,$talla,$pares_disponibles);

        $producto_tienda->mostrar_productos($id_producto_tienda);
        $stock_actual = $producto_tienda->objetos[0]->stock;
        $stock_nuevo = $stock_actual + $pares_disponibles;
        $producto_tienda->sumar_stock($id_producto_tienda,$stock_nuevo);

        $json = array(
            'mensaje'=>'agregada',
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='eliminar_talla'){
        //$formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        //$id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

        $formateado = str_replace(" ","+",$_POST['id']);
        $id_talla = openssl_decrypt($formateado,CODE,KEY);

        $modelo_tallas->eliminar_talla($id_talla);

        $json = array(
            'mensaje'=>'eliminado',
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>