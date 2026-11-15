<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/preguntas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/notificaciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/respuestas.php';

    $producto_tienda = new ProductoTienda();
    $pregunta = new Preguntas();
    $notificaciones = new Notificaciones();
    $historial = new Historial();
    $respuesta = new Respuestas();

    session_start();

    if($_POST['funcion']=='guardar_pregunta'){
        if(!empty($_SESSION['id'])){
            $valor_pregunta = $_POST['pregunta'];
            $id_usuario = $_SESSION['id'];
            $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

            $pregunta->guardar_pregunta($valor_pregunta,$id_producto_tienda,$id_usuario);

            $producto_tienda->mostrar_productos($id_producto_tienda);
            $id_vendedor = $producto_tienda->objetos[0]->id_usuario;
            $titulo = $producto_tienda->objetos[0]->producto;
            $imagen = $producto_tienda->objetos[0]->imagen;
            $asunto = 'Alguien tiene curiosidad sobre uno de tus productos.';
            $url = 'Vista/descripcion_productos.php?producto='.$titulo.'&&id='.$formateado;
            $notificaciones->guardar_notificacion($titulo,$asunto,$valor_pregunta,$imagen,$url,$id_vendedor);

            $descripcion = 'Pregunta enviada: '.$valor_pregunta.' | En el producto: '.' '.$titulo;
            $historial->crear_historial($descripcion,2,4,$id_usuario);

            $json = array(
                'mensaje'=>'pregunta guardada',
                'mensaje_notificacion'=>'Notificacion creada',
                'mensaje_historial'=>'Historial creada'
            );

            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            echo 'Error, Inicia sesión para hacer preguntas.';
        }
    }

    if($_POST['funcion']=='mostrar_preguntas'){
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

        $pregunta->mostrar_preguntas($id_producto_tienda);

        date_default_timezone_set('America/Bogota');
        $fecha_actual = date('d-m-Y');
        $bandera_fecha_1 = '';
        $bandera_fecha_2 = '';

        $preguntas = array();
        foreach($pregunta->objetos as $objeto){

            $respuesta->mostrar_respuestas($objeto->id);
            $respuestas=array();
            if(!empty($respuesta)){
                foreach ($respuesta->objetos as $obj) {

                    $fecha_hora = date_create($obj->fecha_creacion);
                    $hora = $fecha_hora->format('H:i:s');
                    $fecha = date_format($fecha_hora,'d-m-Y');
        
                    if($fecha_actual == $fecha){
                        //La fecha es de hoy
                        $bandera_fecha_2 = '1';
                    }else{
                        $bandera_fecha_2 = '0';
                    }

                    $respuestas=array(
                        'id'=>$obj->id,
                        'contenido'=>$obj->contenido,
                        'fecha'=>$fecha,
                        'hora'=>$hora,
                        'bandera_fecha'=>$bandera_fecha_2,
                        'fecha_creacion'=>$obj->fecha_creacion
                    );
                }
            }

            $fecha_hora = date_create($objeto->fecha_creacion);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha_1 = '1';
            }else{
                $bandera_fecha_1 = '0';
            }

            $preguntas[]=array(
                'id'=>$objeto->id,
                'contenido'=>$objeto->contenido,
                'fecha'=>$fecha,
                'hora'=>$hora,
                'bandera_fecha'=>$bandera_fecha_1,
                'estado_respuesta'=>$objeto->estado_respuesta,
                'nombre_usuario'=>$objeto->nombre_usuario,
                'avatar'=>$objeto->avatar,
                'respuesta'=>$respuestas
            );
        }
        $data = array(
            'bandera'=>$bandera,
            'avatar_sesion'=>$avatar_sesion,
            'nombre_usuario'=>$nombre_usuario,
            'avatar'=>$avatar,
            'preguntas'=>$preguntas
        );
        $jsonstring = json_encode($data);
        echo $jsonstring;
    }
?>