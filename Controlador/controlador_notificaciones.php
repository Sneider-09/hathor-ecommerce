<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/notificaciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';

    $notificaciones = new Notificaciones();
    $historial = new Historial();

    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');

    if($_POST['funcion']=='mostrar_notificaciones'){
        $bandera_fecha = '';
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];

            $notificaciones->mostrar_notificaciones($id_usuario);
            //var_dump($notificaciones);

            $json=array();
            foreach($notificaciones->objetos as $objeto){

                $fecha_hora = date_create($objeto->fecha_creacion);
                $hora = $fecha_hora->format('H:i:s');
                $fecha = date_format($fecha_hora,'d-m-Y');
    
                if($fecha_actual == $fecha){
                    //La fecha es de hoy
                    $bandera_fecha = '1';
                }else{
                    $bandera_fecha = '0';
                }

                $json[]=array(
                    'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                    'titulo'=>$objeto->titulo,
                    'asunto'=>$objeto->asunto,
                    'contenido'=>$objeto->contenido,
                    'imagen'=>$objeto->imagen,
                    'url_1'=>$objeto->url_1,
                    'fecha'=>$fecha,
                    'hora'=>$hora,
                    'bandera_fecha'=>$bandera_fecha
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            echo 'Error, Inicia sesión para interactuar en la plataforma.';
        }
    }

    if($_POST['funcion']=='mostrar_todas_notificaciones'){
        $bandera_fecha = '';
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];

            $notificaciones->mostrar_todas_notificaciones($id_usuario);
            //var_dump($notificaciones);

            $json=array();
            foreach($notificaciones->objetos as $objeto){

                $fecha_hora = date_create($objeto->fecha_creacion);
                $hora = $fecha_hora->format('H:i:s');
                $fecha = date_format($fecha_hora,'d-m-Y');
    
                if($fecha_actual == $fecha){
                    //La fecha es de hoy
                    $bandera_fecha = '1';
                }else{
                    $bandera_fecha = '0';
                }

                $json[]=array(
                    'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                    'titulo'=>$objeto->titulo,
                    'asunto'=>$objeto->asunto,
                    'contenido'=>$objeto->contenido,
                    'imagen'=>$objeto->imagen,
                    'url_1'=>$objeto->url_1,
                    'fecha'=>$fecha,
                    'hora'=>$hora,
                    'bandera_fecha'=>$bandera_fecha,
                    'estado_abierto'=>$objeto->estado_abierto
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            echo 'Error, Inicia sesión para interactuar en la plataforma.';
        }
    }

    if($_POST['funcion']=='eliminar_notificacion'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $id_notificacion_encryptada = $_POST['id_notificacion'];
            $noti_formateado = str_replace(" ","+",$id_notificacion_encryptada);
            $id_notificacion = openssl_decrypt($noti_formateado,CODE,KEY);

            $mensaje = '';
            if(is_numeric($id_notificacion)){
                $notificaciones->eliminar_notificacion($id_notificacion);
                $descripcion = 'Notificación eliminada.';
                $historial->crear_historial($descripcion,3,5,$id_usuario);
                $mensaje = 'notificacion eliminada';
            }else{
                $mensaje = 'error al eliminar';
            }
            $json = array(
                'mensaje_eliminar_noti'=>$mensaje
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            echo 'Error, Inicia sesión para interactuar en la plataforma.';
        }
    }
?>