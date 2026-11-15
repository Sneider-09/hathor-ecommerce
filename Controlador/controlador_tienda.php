<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/empleados.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/mensaje.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    require '../vendor/autoload.php';
    require_once dirname(__DIR__).'/Recursos/Configuracion/smtp.php';

    $modelo_tienda = new Tienda();
    $modelo_empleados = new Empleados();
    $modelo_usuario = new Usuario();
    $modelo_mensaje = new Mensaje();
    $modelo_destino = new Destino();
    $modelo_historial = new Historial();

    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\SMTP;
    use PHPMailer\PHPMailer\Exception;
    $mail = new PHPMailer();

    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');

    if($_POST['funcion']=='mostrar_empleados'){
        $bandera_fecha_creacion = '';
        $bandera_fecha_edicion = '';
        $id_usuario = $_SESSION['id'];
        //var_dump($id_usuario);
        $modelo_tienda->dueño_tienda($id_usuario);

        if(!empty($modelo_tienda->objetos)){
            //DUEÑO
            $id_tienda = $modelo_tienda->objetos[0]->id;
            $modelo_tienda->informacion_tienda($id_tienda);
            $logo_tieda = $modelo_tienda->objetos[0]->imagen_tienda;

            $modelo_empleados->mostrar_empleados($id_tienda);
            //var_dump($modelo_empleados->objetos);
            $json = array();
            foreach($modelo_empleados->objetos as $objeto){

                $fecha_hora_creacion = date_create($objeto->fecha_creacion);
                $hora_creacion = $fecha_hora_creacion->format('H:i:s');
                $fecha_creacion = date_format($fecha_hora_creacion,'d-m-Y');
    
                if($fecha_actual == $fecha_creacion){
                    //La fecha es de hoy
                    $bandera_fecha_creacion = '1';
                }else{
                    $bandera_fecha_creacion = '0';
                }

                $fecha_hora_edicion = date_create($objeto->fecha_edicion);
                $hora_edicion = $fecha_hora_edicion->format('H:i:s');
                $fecha_edicion = date_format($fecha_hora_edicion,'d-m-Y');
    
                if($fecha_actual == $fecha_edicion){
                    //La fecha es de hoy
                    $bandera_fecha_edicion = '1';
                }else{
                    $bandera_fecha_edicion = '0';
                }

                $json[]=array(
                    'id_empleado'=>openssl_encrypt($objeto->id_empleado,CODE,KEY),
                    'fecha_creacion'=>$fecha_creacion,
                    'hora_creacion'=>$hora_creacion,
                    'bandera_fecha_creacion'=>$bandera_fecha_creacion,
                    'fecha_edicion'=>$fecha_edicion,
                    'hora_edicion'=>$hora_edicion,
                    'bandera_fecha_edicion'=>$bandera_fecha_edicion,
                    'nombre'=>$objeto->nombres.' '.$objeto->apellidos,
                    'email'=>$objeto->email,
                    'telefono'=>$objeto->telefono,
                    'avatar'=>$objeto->avatar,
                    'logo_tienda'=>$logo_tieda,
                    'estado'=>$objeto->estado,
                    'cargo'=>$objeto->tipo_usuario
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            //var_dump('NO DUEÑO');
            echo 'error_dueño';
        }
    }

    if($_POST['funcion']=='editar_cargo'){
        $id_usuario = $_SESSION['id'];
        $mensaje = '';
        $id_tipo = '';
        $cargo = '';

        $formateado = str_replace(" ","+",$_POST['id_empleado_administrar']);
        $id_empleado = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_empleado)){

            $opcion_cargo = $_POST['cargo'];
            $imagen = $_POST['imagen_tienda'];
            if($opcion_cargo==0){
                $id_tipo = 3;
                $cargo = 'Vendedor';
            }else{
                $id_tipo = 4;
                $cargo = 'Bodeguero';
            }

            $modelo_tienda->dueño_tienda($id_usuario);
            if(!empty($modelo_tienda->objetos)){
                $modelo_empleados->informacion_empleado($id_empleado);
                $id_usuario_empleado = $modelo_empleados->objetos[0]->id_usuario;

                $modelo_tienda->informacion_tienda($modelo_tienda->objetos[0]->id);
                $nombre_tienda = $modelo_tienda->objetos[0]->nombre_tienda;
                $modelo_usuario->cambiar_cargo($id_empleado,$id_tipo);

                $modelo_usuario->datos_usuario($id_usuario_empleado);
                $modelo_mensaje->crear_mensaje($id_usuario);
                $modelo_mensaje->ultimo_mensaje();
                $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
                $nombre_usuario = $_SESSION['nombre'];
    
                foreach($modelo_usuario->objetos as $objeto){
                    $asunto = 'Cambio de cargo en la empresa.';
                    $contenido2 = "Hola $objeto->nombres $objeto->apellidos, se le ha cambiado su cargo en el almacén.";
                    $envio_mensaje = '
                        <div class="card card-widget widget-user">
                            <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                                <h3 class="widget-user-username">'.$nombre_tienda.'</h3>
                                <h5 class="widget-user-desc"></h5>
                            </div>
                            <div class="widget-user-image">
                                <img class="img-circle elevation-2" src="../../Recursos/Img/Tienda/'.$imagen.'" alt="Imagen Producto">
                            </div>
                            <div class="card-footer">
                                <div class="row">
                                    <div class="col-sm-6 border-right">
                                        <div class="description-block">
                                            <h5 class="description-header">Asunto:</h5>
                                            <span class="">'.$contenido2.'</span>
                                        </div>
                                    </div>
                                    <div class="col-sm-6 border-right">
                                        <div class="description-block">
                                            <h5 class="description-header">Mensaje:</h5>
                                            <span class="">
                                                A partir de ahora se va a desempeñar como '.$cargo.' por lo que ya no tendrá acceso a sus funciones anteriores
                                                y será responsable de otras actividades.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ';
                        $modelo_destino->enviar_mensaje($asunto,$envio_mensaje,$id_usuario_empleado,$id_mensaje);
                    }

                $mensaje = 'success';
            }else{
                $mensaje = 'error_empleado';
            }

            $json = array(
                'mensaje'=>$mensaje
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='contratar_candidato'){
        $id_usuario = $_SESSION['id'];
        $mensaje = '';
        $id_tipo = '';
        $cargo = '';

        $formateado = str_replace(" ","+",$_POST['id_candidato']);
        $id_candidato = openssl_decrypt($formateado,CODE,KEY);
        //var_dump($id_candidato);

        if(is_numeric($id_candidato)){

            $opcion_cargo = $_POST['cargo_candidato'];
            if($opcion_cargo==0){
                $id_tipo = 3;
                $cargo = 'Vendedor';
            }else{
                $id_tipo = 4;
                $cargo = 'Bodeguero';
            }

            $modelo_tienda->dueño_tienda($id_usuario);
            if(!empty($modelo_tienda->objetos)){
                $modelo_tienda->informacion_tienda($modelo_tienda->objetos[0]->id);
                $nombre_tienda = $modelo_tienda->objetos[0]->nombre_tienda;
                $imagen = $modelo_tienda->objetos[0]->imagen_tienda;
                $modelo_usuario->cambiar_cargo($id_candidato,$id_tipo);
                $modelo_empleados->registrar_empleado($id_candidato,$modelo_tienda->objetos[0]->id);

                $modelo_usuario->datos_usuario($id_candidato);
                $modelo_mensaje->crear_mensaje($id_usuario);
                $modelo_mensaje->ultimo_mensaje();
                $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
                $nombre_usuario = $_SESSION['nombre'];
    
                foreach($modelo_usuario->objetos as $objeto){
                    $asunto = 'Contratación.';
                    $contenido2 = "Hola $objeto->nombres $objeto->apellidos, ha sido contratado en el almacén $nombre_tienda.";
                    $envio_mensaje = '
                        <div class="card card-widget widget-user">
                            <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                                <h3 class="widget-user-username">'.$nombre_tienda.'</h3>
                                <h5 class="widget-user-desc"></h5>
                            </div>
                            <div class="widget-user-image">
                                <img class="img-circle elevation-2" src="../../Recursos/Img/Tienda/'.$imagen.'" alt="Imagen Producto">
                            </div>
                            <div class="card-footer">
                                <div class="row">
                                    <div class="col-sm-6 border-right">
                                        <div class="description-block">
                                            <h5 class="description-header">Asunto:</h5>
                                            <span class="">'.$contenido2.'</span>
                                        </div>
                                    </div>
                                    <div class="col-sm-6 border-right">
                                        <div class="description-block">
                                            <h5 class="description-header">Mensaje:</h5>
                                            <span class="">
                                                A partir de ahora se va a desempeñar como '.$cargo.' por lo que ya tendrá acceso diferentes funciones del cargo.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ';
                        $modelo_destino->enviar_mensaje($asunto,$envio_mensaje,$id_candidato,$id_mensaje);
                    }

                $mensaje = 'success';
            }else{
                $mensaje = 'error_empleado';
            }

            $json = array(
                'mensaje'=>$mensaje
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='suspender_activar_empleado'){
        $id_usuario = $_SESSION['id'];
        $mensaje = '';
        $estado_actual = '';
        $nuevo_estado = '';

        $formateado = str_replace(" ","+",$_POST['id_empleado']);
        $id_empleado = openssl_decrypt($formateado,CODE,KEY);
        //var_dump((int)$id_empleado);

        if(is_numeric($id_empleado)){

            $modelo_tienda->dueño_tienda($id_usuario);
            if(!empty($modelo_tienda->objetos)){
                $modelo_empleados->informacion_empleado($id_empleado);
                $id_usuario_empleado = $modelo_empleados->objetos[0]->id_usuario;
                $estado_actual = $modelo_empleados->objetos[0]->estado;

                $modelo_usuario->datos_usuario($id_usuario_empleado);
                $nombre_usuario = $modelo_usuario->objetos[0]->nombres.' '.$modelo_usuario->objetos[0]->apellidos;
                $email = $modelo_usuario->objetos[0]->email;

                $modelo_tienda->informacion_tienda($modelo_tienda->objetos[0]->id);
                $nombre_tienda = $modelo_tienda->objetos[0]->nombre_tienda;

                if($estado_actual=='A'){
                    $nuevo_estado = 'S';
                    $template = "
                        <div style='font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5;'>
                            <table style='max-width: 600px; margin: 20px auto; padding: 20px; background-color: #fff; border-radius: 10px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);'>
                                <tr>
                                    <td style='text-align: center; padding: 20px;'>
                                        <img src='https://cdn-icons-png.flaticon.com/128/1903/1903903.png' alt='Logo' style='max-width: 100px;'>
                                        <h1 style='margin-top: 20px; color: #333;'>Hathor</h1>
                                        <p style='color: #666; font-weight: bold;'>Hola {$nombre_usuario},</p>
                                        <p style='color: #666;'>Su cuenta de empleado ha sido suspendida temporalmente. Por ahora no podrá hacer las actividades de su cargo.</p>
                                        <p style='color: #666;'>La activación se hará por parte del administrador cuando se requiera o en caso de requerir la activación inmediata de sus credenciales puede solicitarla a su empleador.</p>
                        
                                        <p style='color: #666; margin-top: 30px;'>Si tiene alguna pregunta o necesita ayuda, no dude en contactarnos. ¡Estamos aquí para brindarle la mejor experiencia de compra en línea!</p>
                                        <p style='color: #333; font-weight: bold;'>Equipo Hathor</p>
                                    </td>
                                </tr>
                            </table>
                        </div>  
                    ";
                }else if($estado_actual=='S'){
                    $nuevo_estado = 'A';
                    $template = "
                        <div style='font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5;'>
                            <table style='max-width: 600px; margin: 20px auto; padding: 20px; background-color: #fff; border-radius: 10px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);'>
                                <tr>
                                    <td style='text-align: center; padding: 20px;'>
                                        <img src='https://cdn-icons-png.flaticon.com/128/1903/1903903.png' alt='Logo' style='max-width: 100px;'>
                                        <h1 style='margin-top: 20px; color: #333;'>Hathor</h1>
                                        <p style='color: #666; font-weight: bold;'>Hola {$nombre_usuario},</p>
                                        <p style='color: #666;'>Su cuenta de empleado ha sido activada nuevamente. Ya puede continuar desempeñando las actividades de su cargo.</p>
                        
                                        <p style='color: #666; margin-top: 30px;'>Si tiene alguna pregunta o necesita ayuda, no dude en contactarnos. ¡Estamos aquí para brindarle la mejor experiencia de compra en línea!</p>
                                        <p style='color: #333; font-weight: bold;'>Equipo Hathor</p>
                                    </td>
                                </tr>
                            </table>
                        </div>  
                    ";
                }
                $modelo_empleados->suspender_activar_empleado($id_empleado,$nuevo_estado);
                $modelo_usuario->suspender_usuario($id_usuario_empleado,$nuevo_estado);
    
            try {
                //Server settings
                hathor_configurar_smtp($mail);
                $mail->Subject = "Cambios en su cuenta";
                $mail->AltBody = "El dueño del almacén se ha comunicado con usted.";
                $mail->MsgHTML($template);
                //$mail->AddAttachment("files/files.zip");
                //$mail->AddAttachment("files/img03.jpg");
                $mail->AddAddress($email, "Destinatario");
                $mail->IsHTML(true);
            
                if(!$mail->Send()) {
                    $msg = "Error: " . $mail->ErrorInfo;
                } else {
                    $msg = "Mensaje enviado correctamente";
                }
            } catch (Exception $e) {
                $msg = "Error: {$mail->ErrorInfo}";
            }

                $mensaje = 'suspendido';
            }else{
                $mensaje = 'error_empleado';
            }

            $json = array(
                'mensaje'=>$mensaje
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }
?>
