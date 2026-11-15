<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/notificaciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/comentarios.php';

    $producto_tienda = new ProductoTienda();
    $notificaciones = new Notificaciones();
    $historial = new Historial();
    $comentario = new Comentarios();

    session_start();

    if($_POST['funcion']=='guardar_comentario'){
        if(!empty($_SESSION['id'])){
            $valor_comentario = $_POST['comentario'];
            $cantidad_estrellas = $_POST['estrellas'];
            $id_usuario = $_SESSION['id'];
            $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

            if(!empty($valor_comentario) || !empty($cantidad_estrellas)){
                $comentario->guardar_comentario($valor_comentario,$cantidad_estrellas,$id_producto_tienda,$id_usuario);

                $producto_tienda->mostrar_productos($id_producto_tienda);
                $id_vendedor = $producto_tienda->objetos[0]->id_usuario;
                $titulo = $producto_tienda->objetos[0]->producto;
                $imagen = $producto_tienda->objetos[0]->imagen;
                $asunto = 'Alguien comentó uno de tus productos.';
                $url = 'Vista/descripcion_productos.php?producto='.$titulo.'&&id='.$formateado;
                $notificaciones->guardar_notificacion($titulo,$asunto,$valor_comentario,$imagen,$url,$id_vendedor);

                $descripcion = 'Comentaste: '.$valor_comentario.' | En el producto: '.' '.$titulo;
                $historial->crear_historial($descripcion,2,4,$id_usuario);

                $json = array(
                    'mensaje'=>'comentario guardado',
                    'mensaje_notificacion'=>'Notificacion creada',
                    'mensaje_historial'=>'Historial creado'
                );

                $jsonstring = json_encode($json);
                echo $jsonstring;
            }else{
                echo 'sin_calificar';
            }

        }else{
            echo 'Error, Inicia sesión para comentar.';
        }
    }

    if($_POST['funcion']=='mostrar_comentarios'){
        $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

        $producto_tienda->mostrar_productos($id_producto_tienda);
        $id_producto = $producto_tienda->objetos[0]->id_producto;
        $id_usuario = $producto_tienda->objetos[0]->id_usuario;
        $nombre_usuario = $producto_tienda->objetos[0]->nombre_usuario;
        $avatar = $producto_tienda->objetos[0]->avatar;

        $id_usuario_sesion = 0;
        $usuario_sesion = '';
        $avatar_sesion = ''; 
        $bandera = '0';
        if(!empty($_SESSION['id'])){
            $id_usuario_sesion = 1;
            $usuario_sesion = $_SESSION['id'];
            $avatar_sesion = $_SESSION['avatar'];
        }

        if($id_usuario_sesion==1){
            if($id_usuario==$_SESSION['id']){
                //Usuario dueño de la tienda => Responder preguntas
                $bandera = '1';
            }else{
                //Usuario cliente => Hacer preguntas
                $bandera = '2';
            }
        }else{
            //Usuario sin sesion => Ver preguntas y respuestas hechas
            $bandera = '0';
        }

        $comentario->mostrar_comentarios($id_producto_tienda);

        date_default_timezone_set('America/Bogota');
        $fecha_actual = date('d-m-Y');
        $bandera_fecha = '';
        $comentario_nulo = '';

        $comentarios = array();
        foreach($comentario->objetos as $objeto){

            $fecha_hora = date_create($objeto->fecha_creacion);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha = '1';
            }else{
                $bandera_fecha = '0';
            }

            if(!empty($objeto->comentario)){
                //La fecha es de hoy
                $comentario_nulo = 'NO';
            }else{
                $comentario_nulo = 'SI';
            }

            $comentarios[]=array(
                'id'=>$objeto->id,
                'calificacion'=>$objeto->calificacion,
                'comentario'=>$objeto->comentario,
                'fecha'=>$fecha,
                'hora'=>$hora,
                'bandera_fecha'=>$bandera_fecha,
                'comentario_nulo'=>$comentario_nulo,
                'nombre_usuario'=>$objeto->nombre_usuario,
                'avatar'=>$objeto->avatar
            );
        }
        $data = array(
            'bandera'=>$bandera,
            'avatar_sesion'=>$avatar_sesion,
            'nombre_usuario'=>$nombre_usuario,
            'avatar'=>$avatar,
            'comentarios'=>$comentarios
        );
        $jsonstring = json_encode($data);
        echo $jsonstring;
    }
?>