<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';

    $destino = new Destino();
    $destino_2 = new Destino();
    $historial = new Historial();
    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');

    if($_POST['funcion']=='mostrar_mensajes_recibidos'){
        $id_usuario = $_SESSION['id'];
        $destino->mostrar_mensajes_recibidos($id_usuario);
        //var_dump($destino->objetos);
        $json = array();
        foreach($destino->objetos as $objeto){

            $fecha_hora = date_create($objeto->fecha_creacion);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha = '1';
            }else{
                $bandera_fecha = '0';
            }

            $json[] = array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'asunto'=>$objeto->asunto,
                'contenido'=>$objeto->contenido,
                'abierto'=>$objeto->abierto,
                'favorito'=>$objeto->favorito,
                'estado'=>$objeto->estado,
                'fecha'=>$fecha,
                'hora'=>$hora,
                'bandera_fecha'=>$bandera_fecha,
                'fecha_edicion'=>$objeto->fecha_edicion,
                'emisor'=>$objeto->nombres.' '.$objeto->apellidos,
                'r'=>openssl_encrypt(1,CODE,KEY)
            ); 
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='eliminar_mensajes'){
        $id_usuario = $_SESSION['id'];
        $eliminados = json_decode($_POST['eliminados']);
        //var_dump($eliminados);

        $bandera = '1';
        foreach($eliminados as $objeto){
            //echo $objeto;     
            $formateado = str_replace(" ","+",$objeto);
            $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

            if(is_numeric($id_mensaje)){
                $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
                if(!empty($destino->objetos)){
                    //echo 'Mensaje recibido';
                    $destino->eliminar_mensaje($id_mensaje);
                }else{
                    //echo 'Mensaje enviado';
                    $destino->eliminar_mensaje_emisor($id_mensaje);
                }

                $descripcion = 'Mensaje eliminado';
                $historial->crear_historial($descripcion,3,8,$id_usuario);
            }else{
                $bandera = '0';
            }
        }

        if($bandera=='1'){
            //Correcto
            $json = array(
                'mensaje'=>'success'
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            //Datos alterados
            echo 'error';
        }
    }

    if($_POST['funcion']=='remover_favorito'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_mensaje)){
            $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
            if(!empty($destino->objetos)){
                //echo 'Mensaje recibido';
                $destino->remover_favorito($id_mensaje);
            }else{
                //echo 'Mensaje enviado';
                $destino->remover_favorito_emisor($id_mensaje);
            }

            $json=array(
                'mensaje'=>'success'
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='agregar_favorito'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_mensaje)){
            $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
            if(!empty($destino->objetos)){
                //echo 'Mensaje recibido';
                $destino->agregar_favorito($id_mensaje);
            }else{
                //echo 'Mensaje enviado';
                $destino->agregar_favorito_emisor($id_mensaje);
            }

            $json=array(
                'mensaje'=>'success'
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='abrir_mensaje'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_SESSION['message-verification']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);
        //echo $id_mensaje;
        $formateado = str_replace(" ","+",$_SESSION['message-option']);
        $option = openssl_decrypt($formateado,CODE,KEY);
        //echo $option;
        if(is_numeric($option)){
            if(is_numeric($id_mensaje)){
                if($option=='1' || $option=='2' || $option=='3' || $option=='4'){
                    $destino->verificar_usuario_mensaje($id_usuario,$id_mensaje);
                    if(!empty($destino->objetos)){
                        //echo 'Mensaje recibido';
                        $favorito=$destino->objetos[0]->favorito;
                        $destino_2->mensaje_leido($id_mensaje);
                    }else{
                        //echo 'Mensaje enviado';
                        $destino->verificar_usuario_mensaje_emisor($id_usuario,$id_mensaje);

                        if(!empty($destino->objetos)){
                            //Mensaje enviado por nosotros
                            $favorito=$destino->objetos[0]->favorito_emisor;
                            $destino_2->mensaje_leido_emisor($id_mensaje);
                        }
                    }

                    if(!empty($destino->objetos)){
                        $destino->abrir_mensaje($id_mensaje, $id_usuario);

                        if(!empty($destino->objetos)){
                            if($_SESSION['nombre']==$destino->objetos[0]->nombres.' '.$destino->objetos[0]->apellidos){
                                //Enviado
                                $de_para = 'Para: '.$destino->objetos[0]->destino;
                                $estado_de_para = 'enviado';
                            }else{
                                //Recibido
                                $de_para = 'De: '.$destino->objetos[0]->nombres.' '.$destino->objetos[0]    ->apellidos;
                                $estado_de_para = 'recibido';
                            }

                            $fecha_hora = date_create($destino->objetos[0]->fecha_creacion);
                            $hora = $fecha_hora->format('H:i:s');
                            $fecha = date_format($fecha_hora,'d-m-Y');
                
                            if($fecha_actual == $fecha){
                                //La fecha es de hoy
                                $bandera_fecha = '1';
                            }else{
                                $bandera_fecha = '0';
                            }
                            //var_dump($destino->objetos);
                            $json = array(
                                'id'=>openssl_encrypt($destino->objetos[0]->id,CODE,KEY),
                                'asunto'=>$destino->objetos[0]->asunto,
                                'contenido'=>$destino->objetos[0]->contenido,
                                'abierto'=>$destino->objetos[0]->abierto,
                                'favorito'=>$favorito,
                                'estado'=>$destino->objetos[0]->estado,
                                'fecha'=>$fecha,
                                'hora'=>$hora,
                                'bandera_fecha'=>$bandera_fecha,
                                'fecha_edicion'=>$destino->objetos[0]->fecha_edicion,
                                'de_para'=>$de_para,
                                'option'=>$option,
                                'estado_de_para'=>$estado_de_para
                            ); 
                            $jsonstring = json_encode($json);
                            echo $jsonstring;
                        }else{
                            echo 'error'; 
                        }

                    }else{
                        echo 'error';
                    }
                }else{
                    echo 'danger';
                }
            }else{
                echo 'danger';
            }
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='eliminar_mensaje'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);
        $option_formateado = str_replace(" ","+",$_SESSION['message-option']);
        $option = openssl_decrypt($option_formateado,CODE,KEY);

        if(is_numeric($id_mensaje)){
            $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
            if(!empty($destino->objetos)){
                //echo 'Mensaje recibido';
                $destino->eliminar_mensaje($id_mensaje);
            }else{
                //echo 'Mensaje enviado';
                $destino->eliminar_mensaje_emisor($id_mensaje);
            }
            $descripcion = 'Mensaje eliminado';
            $historial->crear_historial($descripcion,3,8,$id_usuario);

            $json=array(
                'mensaje'=>'success',
                'option'=>$option
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='mostrar_mensajes_favoritos'){
        $id_usuario = $_SESSION['id'];
        $destino->mostrar_mensajes_favoritos($id_usuario);
        //var_dump($destino->objetos);
        $json = array();
        foreach($destino->objetos as $objeto){

            $fecha_hora = date_create($objeto->fecha_creacion);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha = '1';
            }else{
                $bandera_fecha = '0';
            }

            $destino->verificar_usuario_mensaje($id_usuario, $objeto->id);
            if(!empty($destino->objetos)){
                //echo 'Mensaje recibido';
                $favorito = $objeto->favorito;
                $abierto = $objeto->abierto;
            }else{
                //echo 'Mensaje enviado';
                $favorito = $objeto->favorito_emisor;
                $abierto = $objeto->abierto_emisor;
            }

            if($_SESSION['nombre']==$objeto->nombres.' '.$objeto->apellidos){
                //Enviado
                $de_para = 'Para: '.$objeto->destino;
            }else{
                //Recibido
                $de_para = 'De: '.$objeto->nombres.' '.$objeto->apellidos;
            }

            $json[] = array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'asunto'=>$objeto->asunto,
                'contenido'=>$objeto->contenido,
                'abierto'=>$abierto,
                'favorito'=>$favorito,
                'estado'=>$objeto->estado,
                'fecha_edicion'=>$objeto->fecha_edicion,
                'fecha'=>$fecha,
                'hora'=>$hora,
                'bandera_fecha'=>$bandera_fecha,
                'de_para'=>$de_para,
                'f'=>openssl_encrypt(3,CODE,KEY)
            ); 
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_mensajes_papelera'){
        $id_usuario = $_SESSION['id'];
        $destino->mostrar_mensajes_papelera($id_usuario);
        //var_dump($destino->objetos);
        $json = array();
        foreach($destino->objetos as $objeto){

            $fecha_hora = date_create($objeto->fecha_creacion);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha = '1';
            }else{
                $bandera_fecha = '0';
            }

            $destino->verificar_usuario_mensaje($id_usuario, $objeto->id);
            if(!empty($destino->objetos)){
                //echo 'Mensaje recibido';
                $favorito = $objeto->favorito;
                $abierto = $objeto->abierto;
            }else{
                //echo 'Mensaje enviado';
                $favorito = $objeto->favorito_emisor;
                $abierto = $objeto->abierto_emisor;
            }

            if($_SESSION['nombre']==$objeto->nombres.' '.$objeto->apellidos){
                //Enviado
                $de_para = 'Para: '.$objeto->destino;
            }else{
                //Recibido
                $de_para = 'De: '.$objeto->nombres.' '.$objeto->apellidos;
            }

            $json[] = array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'asunto'=>$objeto->asunto,
                'contenido'=>$objeto->contenido,
                'abierto'=>$abierto,
                'favorito'=>$favorito,
                'estado'=>$objeto->estado,
                'fecha'=>$fecha,
                'hora'=>$hora,
                'bandera_fecha'=>$bandera_fecha,
                'fecha_edicion'=>$objeto->fecha_edicion,
                'de_para'=>$de_para,
                'p'=>openssl_encrypt(4,CODE,KEY)
            ); 
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='eliminar_mensajes_definitivamente'){
        $id_usuario = $_SESSION['id'];
        $eliminados = json_decode($_POST['eliminados']);
        //var_dump($eliminados);

        $bandera = '1';
        foreach($eliminados as $objeto){
            //echo $objeto;     
            $formateado = str_replace(" ","+",$objeto);
            $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

            if(is_numeric($id_mensaje)){
                $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
                if(!empty($destino->objetos)){
                    //echo 'Mensaje recibido';
                    $destino->eliminar_mensaje_definitivamente($id_mensaje);
                }else{
                    //echo 'Mensaje enviado';
                    $destino->eliminar_mensaje_definitivamente_emisor($id_mensaje);
                }

                $descripcion = 'Mensajes eliminados por completo';
                $historial->crear_historial($descripcion,3,8,$id_usuario);
            }else{
                $bandera = '0';
            }
        }

        if($bandera=='1'){
            //Correcto
            $json = array(
                'mensaje'=>'success'
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            //Datos alterados
            echo 'error';
        }
    }

    if($_POST['funcion']=='eliminar_mensaje_definitivamente'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_mensaje)){
            $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
            if(!empty($destino->objetos)){
                //echo 'Mensaje recibido';
                $destino->eliminar_mensaje_definitivamente($id_mensaje);
            }else{
                //echo 'Mensaje enviado';
                $destino->eliminar_mensaje_definitivamente_emisor($id_mensaje);
            }

            $descripcion = 'Mensaje eliminado por completo';
            $historial->crear_historial($descripcion,3,8,$id_usuario);

            $json=array(
                'mensaje'=>'success'
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='mostrar_mensajes_enviados'){
        $id_usuario = $_SESSION['id'];
        $destino->mostrar_mensajes_enviados($id_usuario);
        //var_dump($destino->objetos);
        $json = array();
        foreach($destino->objetos as $objeto){

            $fecha_hora = date_create($objeto->fecha_creacion);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha = '1';
            }else{
                $bandera_fecha = '0';
            }

            $json[] = array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'asunto'=>$objeto->asunto,
                'contenido'=>$objeto->contenido,
                'abierto'=>$objeto->abierto,
                'favorito'=>$objeto->favorito,
                'estado'=>$objeto->estado,
                'fecha'=>$fecha,
                'hora'=>$hora,
                'bandera_fecha'=>$bandera_fecha,
                'fecha_edicion'=>$objeto->fecha_edicion,
                'emisor'=>$objeto->nombres.' '.$objeto->apellidos,
                'destino'=>$objeto->destino,
                'e'=>openssl_encrypt(2,CODE,KEY)
            ); 
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='restaurar_mensajes'){
        $id_usuario = $_SESSION['id'];
        $eliminados = json_decode($_POST['eliminados']);
        //var_dump($eliminados);

        $bandera = '1';
        foreach($eliminados as $objeto){
            //echo $objeto;     
            $formateado = str_replace(" ","+",$objeto);
            $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

            if(is_numeric($id_mensaje)){
                $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
                if(!empty($destino->objetos)){
                    //echo 'Mensaje recibido';
                    $destino->restaurar_mensaje($id_mensaje);
                }else{
                    //echo 'Mensaje enviado';
                    $destino->restaurar_mensaje_emisor($id_mensaje);
                }

                $descripcion = 'Mensaje restaurado';
                $historial->crear_historial($descripcion,3,8,$id_usuario);
            }else{
                $bandera = '0';
            }
        }

        if($bandera=='1'){
            //Correcto
            $json = array(
                'mensaje'=>'success'
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            //Datos alterados
            echo 'error';
        }
    }

    if($_POST['funcion']=='restaurar_mensaje'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_mensaje)){
            $destino->verificar_usuario_mensaje($id_usuario, $id_mensaje);
            if(!empty($destino->objetos)){
                //echo 'Mensaje recibido';
                $destino->restaurar_mensaje($id_mensaje);
            }else{
                //echo 'Mensaje enviado';
                $destino->restaurar_mensaje_emisor($id_mensaje);
            }

            $descripcion = 'Mensaje restaurado';
            $historial->crear_historial($descripcion,1,8,$id_usuario);
        }else{
            echo 'error';
        }

        $json=array(
            'mensaje'=>'success'
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='obtener_informacion_mensaje'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_mensaje)){
            $destino->obtener_informacion_mensaje($id_mensaje);
            //var_dump($destino->objetos);
            $json = array(
                'id_usuario'=>openssl_encrypt($destino->objetos[0]->id_usuario,CODE,KEY),
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='obtener_contenido_mensaje'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_mensaje = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_mensaje)){
            $destino->obtener_contenido_mensaje($id_mensaje);
            //var_dump($destino->objetos);
            $json = array(
                'contenido'=>$destino->objetos[0]->contenido,
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='contadores'){
        $id_usuario = $_SESSION['id'];
        $destino->contador_mensajes($id_usuario);
        $json=array(
            'contador_mensaje'=>$destino->objetos[0]->contador_mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>