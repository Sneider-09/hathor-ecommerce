<?php
    session_start();

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tokens.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/fecha_cumple.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/ventas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    require '../vendor/autoload.php';
    require_once dirname(__DIR__).'/Recursos/Configuracion/smtp.php';

    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\SMTP;
    use PHPMailer\PHPMailer\Exception;

    $usuario = new Usuario();
    $historial = new Historial;
    $modelo_tokens = new Tokens;
    $modelo_fecha_cumple = new FechaCumple;
    $modelo_ventas = new Ventas;
    $mail = new PHPMailer();

    if($_POST['funcion']=='iniciar_sesion'){
        $nombre_usuario = $_POST['nombre_usuario'];
        $pass = $_POST['pass'];
        $usuario->verificar_usuario($nombre_usuario);
        //var_dump($usuario);
        //echo $usuario->objetos[0]->pass;

        $mensaje = '';
        if($usuario->objetos!=null){
            if($usuario->objetos[0]->estado == 'P'){
                $mensaje = 'pendiente';
            }else if($usuario->objetos[0]->estado == 'S'){
                $mensaje = 'suspendido';
            }else{
                $contrasena_bd = openssl_decrypt($usuario->objetos[0]->pass,CODE,KEY);
                if($contrasena_bd==$pass){
                    $_SESSION['id']=$usuario->objetos[0]->id;
                    $_SESSION['nombre_usuario']=$usuario->objetos[0]->nombre_usuario;
                    $_SESSION['tipo_usuario']=$usuario->objetos[0]->id_tipo;
                    $_SESSION['avatar']=$usuario->objetos[0]->avatar;
                    $_SESSION['nombre']=$usuario->objetos[0]->nombres.' '.$usuario->objetos[0]->apellidos;
                    
                    $mensaje = 'inicio';
                }else{
                    $mensaje = 'error';
                }
            }
        }else{
            $mensaje = 'error';
        }
        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='verificar_sesion'){
        if(!empty($_SESSION['id'])){
            $json[]=array(
                'id'=>$_SESSION['id'],
                'nombre_usuario'=>$_SESSION['nombre_usuario'],
                'tipo_usuario'=>$_SESSION['tipo_usuario'],
                'avatar'=>$_SESSION['avatar']
            );
            $jsonstring = json_encode($json[0]);
            echo $jsonstring;
        }else{
            echo '';
        }
    }

    if($_POST['funcion']=='verificar_usuario'){
        $nombre_usuario = $_POST['value'];
        //var_dump($nombre_usuario);
        $usuario->verificar_usuario($nombre_usuario);
        //var_dump($usuario);
        if($usuario->objetos!=null){
            echo 'existe';
        }
    }

    if($_POST['funcion']=='verificar_correo'){
        $correo = $_POST['value'];
        //var_dump($correo);
        $usuario->verificar_correo($correo);
        //var_dump($usuario->objetos[0]->email);
        if($usuario->objetos!=null){
            //var_dump($usuario->objetos[0]->email);
            echo 'existe';
        }
    }

    if($_POST['funcion']=='registrar_usuario'){
        $nombres = $_POST['nombres'];
        $apellidos = $_POST['apellidos'];
        $identificacion = $_POST['identificacion'];
        $telefono = $_POST['telefono'];
        $nombre_usuario = $_POST['nombre_usuario'];
        $pass = openssl_encrypt($_POST['pass'],CODE,KEY);
        $email = $_POST['email'];
        $hash = md5( rand(0,1000) );

        $usuario->registrar_usuario($nombres,$apellidos,$identificacion,$telefono,$nombre_usuario,$pass,$email,$hash);

        $template = "
            <div style='font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5;'>
                <table style='max-width: 600px; margin: 20px auto; padding: 20px; background-color: #fff; border-radius: 10px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);'>
                    <tr>
                        <td style='text-align: center; padding: 20px;'>
                            <img src='https://cdn-icons-png.flaticon.com/128/1903/1903903.png' alt='Logo de mi canal' style='max-width: 100px;'>
                            <h1 style='margin-top: 20px; color: #333;'>¡Bienvenido a Hathor!</h1>
                            <p style='color: #666; font-weight: bold;'>Hola {$nombre_usuario},</p>
                            <p style='color: #666;'>¡Nos alegra que esté aquí! En Hathor, estamos listos para ayudarle a encontrar el calzado ideal que refleje su estilo y comodidad en cualquier situación.</p>
                            <p style='color: #666;'>Para comenzar a disfrutar de todas las ventajas de su cuenta en Hathor, necesitamos que la active haciendo clic en el enlace de activación:</p>
            
                            <p style='color: #666; margin-top: 30px;'>                            
                                <a href='http://localhost/Hathor/Vista/verify.php?email={$email}&hash={$hash}' 
                                        style='background-color: #3A7680;
                                        color: #ddf0f0;
                                        padding: 10px 20px;
                                        border: none;
                                        border-radius: 4px;
                                        text-decoration: none;
                                        font-size: 16px;
                                        cursor: pointer;'>
                                    Activar mi cuenta
                                </a>
                            </p>
            
                            <p style='color: #666; margin-top: 30px;'>Si tiene alguna pregunta o necesita ayuda, no dude en contactarnos. ¡Estamos aquí para brindarle la mejor experiencia de compra en línea!</p>
                            <p style='color: #333; font-weight: bold;'>Equipo Hathor</p>
                        </td>
                    </tr>
                </table>
            </div>
        ";

        try {
            //Server settings
            hathor_configurar_smtp($mail);
            $mail->Subject = "Bienvenido a Hathor";
            $mail->AltBody = "Hola, con este correo sabremos que eres tú.";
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

        $json = array(
            'mensaje'=>'registrado'
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='activar_cuenta'){
        $msg = '';
        $hash = $_SESSION['confirmar-hash'];
        $usuario->verificar_hash($hash);

        if($usuario->objetos[0]->estado == 'P'){
            $usuario->activar_cuenta($hash);
            $msg = 'Activada';
        }else if($usuario->objetos[0]->estado == 'A'){
            $msg = "verificada";
        }
        else{
            $msg = "error";
        }

        $json = array(
            'mensaje'=>$msg
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='datos_usuario'){
        $bandera_cumple = '';
        $id_fecha = '';
        $fecha_cumple = '';
        $total_gastado = '';
        $pares_comprados = '';

        $usuario->datos_usuario($_SESSION['id']);
        $modelo_fecha_cumple->mostrar_fechas_cumple($_SESSION['id']);
        
        

        if(!empty($modelo_fecha_cumple->objetos)){
            $bandera_cumple = 'Y';
            $id_fecha = openssl_encrypt($modelo_fecha_cumple->objetos[0]->id,CODE,KEY);
            $fecha_cumple = $modelo_fecha_cumple->objetos[0]->fecha;
        }else{
            $bandera_cumple = 'N';
        }

        $modelo_ventas->compras_usuario($_SESSION['id']);
        //var_dump($modelo_ventas->objetos);
        if(!empty($modelo_ventas->objetos)){
            $total_gastado = $modelo_ventas->objetos[0]->total_gastado;
            $pares_comprados = $modelo_ventas->objetos[0]->pares_comprados;

            
        }else{
            $total_gastado = '0';
            $pares_comprados = '0';
        }
        //var_dump($total_gastado);
        //var_dump($pares_comprados);

        foreach($usuario->objetos as $objeto){
            $json[]=array(
                'nombre_usuario'=>$objeto->nombre_usuario,
                'nombres'=>$objeto->nombres,
                'apellidos'=>$objeto->apellidos,
                'identificacion'=>$objeto->identificacion,
                'telefono'=>$objeto->telefono,
                'email'=>$objeto->email,
                'avatar'=>$objeto->avatar,
                'tipo_usuario'=>$objeto->tipo,
                'bandera_cumple'=>$bandera_cumple,
                'id_fecha'=>$id_fecha,
                'fecha_cumple'=>$fecha_cumple,
                'total_gastado'=>$total_gastado,
                'pares_comprados'=>$pares_comprados,
            );
        }
        $jsonstring = json_encode($json[0]);
        echo $jsonstring;
    }

    if($_POST['funcion']=='editar_datos'){
        $id_usuario = $_SESSION['id'];
        $nombres = $_POST['editar_nombres'];
        $apellidos = $_POST['editar_apellidos'];
        $identificacion = $_POST['editar_identificacion'];
        $telefono = $_POST['editar_telefono'];
        $email = $_POST['editar_email'];
        $avatar = $_FILES['editar_avatar']['name'];
        //echo $avatar;

        $usuario->datos_usuario($id_usuario);
        $datos_editados='los cambios fueron: ';

        $mensaje = '';
        if($nombres!=$usuario->objetos[0]->nombres || $apellidos!=$usuario->objetos[0]->apellidos || 
            $identificacion!=$usuario->objetos[0]->identificacion || $telefono!=$usuario->objetos[0]->telefono ||
            $email!=$usuario->objetos[0]->email || $avatar!=''){
                
                if($nombres!=$usuario->objetos[0]->nombres){
                    $datos_editados.='su nombre cambió de '.$usuario->objetos[0]->nombres.' a '.$nombres.' ';
                }
                if($apellidos!=$usuario->objetos[0]->apellidos){
                    $datos_editados.='su apellido cambió de '.$usuario->objetos[0]->apellidos.' a '.$apellidos.' ';
                }
                if($identificacion!=$usuario->objetos[0]->identificacion){
                    $datos_editados.='su número de identificación cambió de '.$usuario->objetos[0]->identificacion.' a '.$identificacion.' ';
                }
                if($telefono!=$usuario->objetos[0]->telefono){
                    $datos_editados.='su número de contacto cambió de '.$usuario->objetos[0]->telefono.' a '.$telefono.' ';
                }
                if($email!=$usuario->objetos[0]->email){
                    $datos_editados.='su email cambió de '.$usuario->objetos[0]->email.' a '.$email.' ';
                }
                if($avatar!=''){
                    $datos_editados.= 'Cambió su avatar';
                    $nombre = uniqid().'-'.uniqid();
                    $archivo = $nombre;
                    $extension = pathinfo($avatar,PATHINFO_EXTENSION);
                    $nombre_base = basename($archivo,'.'.$extension);
                    //$ruta = '../Recursos/Img/Avatar/'.$nombre;
                    //move_uploaded_file($_FILES['editar_avatar']['tmp_name'],$ruta);
                    $handle = new \Verot\Upload\Upload($_FILES['editar_avatar']);
                    if ($handle->uploaded) {
                        $handle->file_new_name_body   = $nombre_base;
                        $handle->image_resize         = true;
                        $handle->image_x              = 200;
                        $handle->image_y              = 200;
                        $handle->process('../Recursos/Img/Avatar/');
                        if ($handle->processed) {
                            //echo 'image resized';
                            $handle->clean();
                        } else {
                            echo 'error : ' . $handle->error;
                        }
                    }
        
                    $usuario->datos_usuario($id_usuario);
                    foreach($usuario->objetos as $objeto){
                        $avatar_actual = $objeto->avatar;
                        if($avatar_actual!='avatar_defecto.png'){
                            unlink('../Recursos/Img/Avatar/'.$avatar_actual);
                        }
                    }
                    $_SESSION['avatar']=$nombre.'.'.$extension;
                }else{
                    $nombre='';
                }

                $usuario->editar_datos($id_usuario,$nombres,$apellidos,$identificacion,$telefono,$email,$nombre.'.'.$extension);
                $descripcion = 'Datos personales editados, '.$datos_editados;
                $historial->crear_historial($descripcion,1,1,$id_usuario);
                $mensaje = 'editado';
        }else{
            $mensaje = 'danger';
        }
        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='cambiar_contrasena'){
        $id_usuario =$_SESSION['id'];
        $nombre_usuario = $_SESSION['nombre_usuario'];
        $contrasena_actual = $_POST['contrasena_actual'];
        $contrasena_nueva = $_POST['contrasena_nueva'];

        $usuario->verificar_usuario($nombre_usuario);
        $mensaje = '';
        if(!empty($usuario->objetos)){
            $contrasena_bd = openssl_decrypt($usuario->objetos[0]->pass,CODE,KEY);
            if($contrasena_bd==$contrasena_actual){
                $contrasena_nueva_encriptada = openssl_encrypt($contrasena_nueva,CODE,KEY);
                $usuario->cambiar_contrasena($id_usuario,$contrasena_nueva_encriptada);

                $descripcion = 'Cambió su contraseña';
                $historial->crear_historial($descripcion,1,1,$id_usuario);
                $mensaje = 'cambio';
            }else{
                $mensaje = 'error';
            }
        }else{
            $mensaje = 'error';
        }
        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_destinatarios'){
        $id_usuario =$_SESSION['id'];
        $usuario->mostrar_destinatarios($id_usuario);

        foreach($usuario->objetos as $objeto){
            $json[] = array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'username'=>$objeto->nombre_usuario,
                'nombre_completo'=>$objeto->nombres.' '.$objeto->apellidos,
            );
        }

        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='enviar_correo_recuperacion'){
        $email = $_POST['email'];

        $usuario->usuario($email);
        $id_usuario = openssl_encrypt($usuario->objetos[0]->id,CODE,KEY);;
        $token = md5( rand(0,1000) );
        $nombre_usuario = $usuario->objetos[0]->nombre_usuario;
        //var_dump($id_usuario.' '.$nombre_usuario);

        $modelo_tokens->crear($token,$usuario->objetos[0]->id);
        
        $template = "
            <div style='max-width: 600px; margin: 20px auto; padding: 20px; background-color: #fff; border-radius: 10px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);'>
                <tr>
                    <td style='text-align: center; padding: 20px;'>
                        <img src='https://cdn-icons-png.flaticon.com/128/1903/1903903.png' alt='Logo de mi canal' style='max-width: 100px;'>
                        <h1 style='margin-top: 20px; color: #333;'>Hola {$nombre_usuario}</h1>
                        <p style='color: #666;'>Para recuperar la contraseña de su cuenta en Hathor, debe hacer clic en el siguiente enlace:</p>

                        <p style='color: #666; margin-top: 30px;'>                            
                            <a href='http://localhost/Hathor/Vista/RecuperarContrasena/cambiar_contrasena.php?id={$id_usuario}&&token={$token}' 
                                    style='background-color: #3A7680;
                                    color: #ddf0f0;
                                    padding: 10px 20px;
                                    border: none;
                                    border-radius: 4px;
                                    text-decoration: none;
                                    font-size: 16px;
                                    cursor: pointer;'>
                                Cambiar contraseña
                            </a>
                        </p>

                        <p style='color: #666; margin-top: 30px;'>Si tiene alguna pregunta o necesita ayuda, no dude en contactarnos. ¡Estamos aquí para brindarle la mejor experiencia de compra en línea!</p>
                        <p style='color: #333; font-weight: bold;'>Equipo Hathor</p>
                    </td>
                </tr>
            </div>
        ";

        try {
            //Server settings
            hathor_configurar_smtp($mail);
            $mail->Subject = "Recuperar contraseña de Hathor";
            $mail->AltBody = "Hola, con este correo podrás cambiar tu contraseña.";
            $mail->MsgHTML($template);
            //$mail->AddAttachment("files/files.zip");
            //$mail->AddAttachment("files/img03.jpg");
            $mail->AddAddress($email, "Destinatario");
            $mail->IsHTML(true);
        
            if(!$mail->Send()) {
                $msg = "Error: " . $mail->ErrorInfo;
            } else {
                $msg = "enviado";
            }
            
        } catch (Exception $e) {
            $msg = "Error: {$mail->ErrorInfo}";
        }

        $json = array(
            'mensaje'=>$msg
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='verificar_id'){
        $formateado = str_replace(" ","+",$_SESSION['confirmar-id']);
        $id_usuario = openssl_decrypt($formateado,CODE,KEY);
        $token = $_SESSION['confirmar-token'];
        $modelo_tokens->validar_token($id_usuario,$token);

        if(is_numeric($id_usuario)){
            //echo 'sirve';
            $usuario->datos_usuario($id_usuario);
            if(!empty($usuario->objetos) && !empty($modelo_tokens->objetos)){
                echo 'success';
            }else{
                echo 'danger';
            }
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='contrasena_existe'){
        $formateado = str_replace(" ","+",$_SESSION['confirmar-id']);
        $id_usuario = openssl_decrypt($formateado,CODE,KEY);
        $contrasena = $_POST['value'];
        
        $usuario->datos_usuario($id_usuario);

        if($usuario->objetos!=null){
            $formateado = str_replace(" ","+", $usuario->objetos[0]->pass);
            $pass_bd = openssl_decrypt($formateado,CODE,KEY);
            if($pass_bd == $contrasena){
                echo 'existe';
            }
        }
    }

    if($_POST['funcion']=='nueva_contrasena'){
        $token = $_SESSION['confirmar-token'];
        $formateado = str_replace(" ","+",$_SESSION['confirmar-id']);
        $id_usuario = openssl_decrypt($formateado,CODE,KEY);
        $pass = openssl_encrypt($_POST['contrasena'],CODE,KEY);

        $usuario->cambiar_contrasena($id_usuario,$pass);
        $modelo_tokens->remover_token($id_usuario,$token);
        $modelo_tokens->eliminar_tokens();

        $json = array(
            'mensaje'=>'cambio'
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='buscar_usuario'){
        $email = $_POST['buscar'];
        $usuario->buscar_candidato($email);
        //var_dump($email);

        $json = array();
        foreach($usuario->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'nombre_usuario'=>$objeto->nombre_usuario,
                'nombres'=>$objeto->nombres,
                'apellidos'=>$objeto->apellidos,
                'telefono'=>$objeto->telefono,
                'email'=>$objeto->email,
                'avatar'=>$objeto->avatar
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='guardar_fecha_cumple'){
        $id_usuario =$_SESSION['id'];
        $fecha_cumple = $_POST['fecha_cumple'];
        $descripcion = 'Se agregó como fecha de cumpleaños: '.$fecha_cumple;
        //var_dump($id_usuario,' ',$fecha_cumple);

        $modelo_fecha_cumple->guardar_fecha($id_usuario,$fecha_cumple);
        $historial->crear_historial($descripcion,2,1,$id_usuario);

        $json = array(
            'mensaje'=>'guardada'
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='eliminar_fecha_cumple'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id_fecha']);
        $id_fecha = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_fecha)){
            $modelo_fecha_cumple->elimar_fecha($id_fecha);
            $descripcion = 'Se eliminó su fecha de cumpleaños.';
            $historial->crear_historial($descripcion,3,1,$id_usuario);

            $mensaje = 'eliminada';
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
