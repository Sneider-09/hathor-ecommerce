<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/imagenes.php';
    require '../vendor/autoload.php';

    $producto_tienda = new ProductoTienda();
    $historial = new Historial();
    $modelo_imagenes = new Imagenes();

    session_start();

    if($_POST['funcion']=='mostrar_imagenes'){
        $formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
        $modelo_imagenes->mostrar_imagenes($id_producto_tienda);
        //var_dump($id_producto_tienda);

        $json = array();
        foreach($modelo_imagenes->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'imagen'=>$objeto->nombre_imagen,
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='eliminar_imagen'){
        //$formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        //$id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

        $formateado = str_replace(" ","+",$_POST['id']);
        $id_imagen = openssl_decrypt($formateado,CODE,KEY);
        
        $img_actual = $_POST['img'];

        $modelo_imagenes->eliminar_imagen($id_imagen);

        if($img_actual!='producto_defecto.png'){
            unlink($_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Img/Productos/'.$img_actual);
        }

        $json = array(
            'mensaje'=>'eliminado',
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='agregar_imagen'){
        $formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

        $img = $_FILES['imagen']['name'];
        //$nombre_imagen = uniqid().'-'.$imagen;
        //$ruta = '../Recursos/Img/Productos/'.$nombre_imagen;
        //move_uploaded_file($_FILES['imagen']['tmp_name'],$ruta);

        $nombre_imagen = uniqid().'-'.uniqid();
        $archivo = $nombre_imagen;
        $extension = pathinfo($img,PATHINFO_EXTENSION);
        $nombre_base = basename($archivo,'.'.$extension);

        $handle = new \Verot\Upload\Upload($_FILES['imagen']);
        if ($handle->uploaded) {
            $handle->file_new_name_body   = $nombre_base;
            $handle->image_resize         = true;
            $handle->image_x              = 840;
            $handle->image_y              = 940;
            $handle->process('../Recursos/Img/Productos/');
            if ($handle->processed) {
                //echo 'image resized';
                $handle->clean();
            } else {
                echo 'error : ' . $handle->error;
            }
        }
        $modelo_imagenes->agregar_imagen($id_producto_tienda,$nombre_imagen.'.'.$extension);

        $json = array(
            'mensaje'=>'agregada',
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>