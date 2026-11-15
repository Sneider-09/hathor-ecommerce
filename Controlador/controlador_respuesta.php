<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/preguntas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/respuestas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/notificaciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';

    $producto_tienda = new ProductoTienda();
    $pregunta = new Preguntas();
    $respuesta = new Respuestas();
    $notificaciones = new Notificaciones();
    $historial = new Historial();

    session_start();

    if($_POST['funcion']=='guardar_respuesta'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $valor_respuesta = $_POST['respuesta'];
            $id_pregunta = $_POST['id_pregunta'];
            $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

            $respuesta->guardar_respuesta($valor_respuesta,$id_pregunta);

            $producto_tienda->mostrar_productos($id_producto_tienda);
            $titulo = $producto_tienda->objetos[0]->producto;
            $imagen = $producto_tienda->objetos[0]->imagen;
            $asunto = 'Parece que respondieron tu duda.';
            $url = 'Vista/descripcion_productos.php?producto='.$titulo.'&&id='.$formateado;
            $pregunta->usuario_pregunta($id_pregunta);
            $id_cliente = $pregunta->objetos[0]->id;
            $notificaciones->guardar_notificacion($titulo,$asunto,$valor_respuesta,$imagen,$url,$id_cliente);

            $descripcion = 'Respuesta enviada: '.$valor_respuesta.' | En el producto: '.' '.$titulo;
            $historial->crear_historial($descripcion,2,4,$id_usuario);

            $json = array(
                'mensaje'=>'respuesta guardada',
                'mensaje_respuesta'=>'notificacion de respuesta guardada',
                'mensaje_historial'=>'Historial creada'
            );

            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            echo 'Error, Inicia sesión para responder preguntas.';
        }
    }
?>