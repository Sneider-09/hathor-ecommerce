<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/mensaje.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';

    $destino = new Destino();
    $mensaje = new Mensaje();
    $usuario = new Usuario();
    $historial = new Historial();
    session_start();

    if($_POST['funcion']=='redactar_mensaje'){
        $id_usuario = $_SESSION['id'];

        if(!empty($_POST['para'])){
            //echo 'redactar mensaje';
            $para = $_POST['para'];
        }else{
            //echo 'responder mensaje';
            $para = $_POST['usuario_destino'];
        }

        $asunto = $_POST['asunto'];
        $contenido = $_POST['contenido'];
        
        $formateado = str_replace(" ","+",$para);
        $destinatario = openssl_decrypt($formateado,CODE,KEY);

        //echo $destinatario.' '.$asunto.' '.$contenido;

        if(is_numeric($destinatario)){
            $mensaje->crear_mensaje($id_usuario);
            $mensaje->ultimo_mensaje();
            $id_mensaje=$mensaje->objetos[0]->ultimo_mensaje;
            $destino->enviar_mensaje($asunto,$contenido,$destinatario,$id_mensaje);

            $usuario->datos_usuario($destinatario);
            $nombre_completo = $usuario->objetos[0]->nombres.' '.$usuario->objetos[0]->apellidos;
            $descripcion = 'Mensaje enviado para: '.$nombre_completo;
            $historial->crear_historial($descripcion,2,8,$id_usuario);

            $json=array(
                'mensaje'=>'success'
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }
?>