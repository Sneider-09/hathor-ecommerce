<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/marca.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/mensaje.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto.php';
    require '../vendor/autoload.php';

    $marca = new Marca();
    $modelo_usuario = new Usuario();
    $modelo_mensaje = new Mensaje();
    $modelo_destino = new Destino();
    $modelo_producto = new Producto();
    $historial = new Historial();
    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');

    if($_POST['funcion']=='selecciona_marca'){
        $marca->selecciona_marca();
        foreach($marca->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'marca'=>$objeto->marca
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_todas_marcas'){
        $bandera_fecha = '';
        $marca->mostrar_todas_marcas();
        $json=array();
        foreach($marca->objetos as $objeto){
            $modelo_producto->buscar_producto_marca($objeto->id);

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
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'marca'=>$objeto->marca,
                'descripcion'=>$objeto->descripcion,
                'logo'=>$objeto->logo,
                'veces_usada'=>$modelo_producto->objetos[0]->cantidad,
                'fecha_creacion'=>$fecha_creacion,
                'hora_creacion'=>$hora_creacion,
                'bandera_fecha_creacion'=>$bandera_fecha_creacion,
                'fecha_edicion'=>$fecha_edicion,
                'hora_edicion'=>$hora_edicion,
                'bandera_fecha_edicion'=>$bandera_fecha_edicion,
                'estado'=>$objeto->estado,
                'tipo_usuario'=>$_SESSION['tipo_usuario']
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='guardar_marca'){
        $id_usuario = $_SESSION['id'];
        $nombre_marca = $_POST['nombre_marca'];
        $desc = $_POST['desc'];
        $logo = $_FILES['logo']['name'];
        //$ruta = '../Recursos/Img/Marcas/'.$nombre_logo;
        //move_uploaded_file($_FILES['logo']['tmp_name'],$ruta);

        $nombre_logo = uniqid().'-'.uniqid();
        $archivo = $nombre_logo;
        $extension = pathinfo($logo,PATHINFO_EXTENSION);
        $nombre_base = basename($archivo,'.'.$extension);

        $handle = new \Verot\Upload\Upload($_FILES['logo']);
        if ($handle->uploaded) {
            $handle->file_new_name_body   = $nombre_base;
            $handle->image_resize         = true;
            $handle->image_x              = 200;
            $handle->image_y              = 200;
            $handle->process('../Recursos/Img/Marcas/');
            if ($handle->processed) {
                //echo 'image resized';
                $handle->clean();
            } else {
                echo 'error : ' . $handle->error;
            }
        }

        $marca->guardar_marca($nombre_marca,$desc,$nombre_logo.'.'.$extension);

        $descripcion = 'Se agregó la marca: '.$nombre_marca;
        $historial->crear_historial($descripcion,2,7,$id_usuario);

        //Mensaje para usuario administrador
        $modelo_usuario->buscar_administrador();
        $modelo_mensaje->crear_mensaje($id_usuario);
        $modelo_mensaje->ultimo_mensaje();
        $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
        $nombre_usuario = $_SESSION['nombre'];

        foreach($modelo_usuario->objetos as $objeto){
            $asunto = 'Nueva marca agregada al sistema.';
            $contenido2 = "Hola $objeto->nombres $objeto->apellidos, a continuación se muestra la información de la marca que ha sido agregada.";
            $mensaje = '
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 class="widget-user-username">'.$nombre_marca.'</h3>
                        <h5 class="widget-user-desc">'.$desc.'</h5>
                    </div>
                    <div class="widget-user-image">
                        <img class="img-circle elevation-2" src="../../Recursos/Img/Marcas/'.$nombre_logo.'.'.$extension.'" alt="Imagen Marca">
                    </div>
                    <div class="card-footer">
                        <div class="row">
                            <div class="col-sm-6 border-right">
                                <div class="description-block">
                                    <h5 class="description-header">La marca fue creada por:</h5>
                                    <span class="description-text">'.$nombre_usuario.'</span>
                                </div>
                            </div>
                            <div class="col-sm-6 border-right">
                                <div class="description-block">
                                    <h5 class="description-header">Mensaje:</h5>
                                    <span class="description-text">'.$contenido2.'</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ';
            $modelo_destino->enviar_mensaje($asunto,$mensaje,$objeto->id,$id_mensaje);

            $mensaje = 'marca_creada';
        }

        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='editar_marca'){
        $id_usuario = $_SESSION['id'];
        $editar_marca = $_POST['editar_marca'];
        $editar_desc = $_POST['editar_desc'];
        $editar_logo = $_FILES['editar_logo']['name'];
        $formateado = str_replace(" ","+",$_POST['id_marca_editar']);
        $id_marca = openssl_decrypt($formateado,CODE,KEY);
        $datos_editados = 'en el módulo Marcas: ';
        $cambios_mensaje = 'Los datos editados fueron: ';
        $nombre_logo = '';
        $extension = '';
        $img_mensaje = '';

        $mensaje = '';
        if(is_numeric($id_marca)){
            $marca->informacion_marca($id_marca);
            //var_dump($marca);
            if($editar_marca!=$marca->objetos[0]->marca || $editar_logo!='' || $editar_desc!=$marca->objetos[0]->descripcion){
                if($editar_marca!=$marca->objetos[0]->marca){
                    $datos_editados.='El nombre de la marca '.$marca->objetos[0]->marca.' cambió a '.$editar_marca.'. ';
                    $cambios_mensaje.='El nombre de la marca '.$marca->objetos[0]->marca.' cambió a '.$editar_marca.'. ';
                }

                if($editar_desc!=$marca->objetos[0]->descripcion){
                    $datos_editados.=$marca->objetos[0]->marca.' cambió su descripción a: '.$editar_desc.'. ';
                    $cambios_mensaje.='se cambió su descripción a: '.$editar_desc.'. ';
                }

                if($editar_logo!=''){
                    $datos_editados.=$marca->objetos[0]->marca.' cambió de imagen.';
                    $cambios_mensaje.='Cambio de imagen.';;
                    //$ruta = '../Recursos/Img/Marcas/'.$nombre_logo;
                    //move_uploaded_file($_FILES['editar_logo']['tmp_name'],$ruta);
                    $nombre_logo = uniqid().'-'.uniqid();
                    $archivo = $nombre_logo;
                    $extension = pathinfo($editar_logo,PATHINFO_EXTENSION);
                    $nombre_base = basename($archivo,'.'.$extension);

                    $handle = new \Verot\Upload\Upload($_FILES['editar_logo']);
                    if ($handle->uploaded) {
                        $handle->file_new_name_body   = $nombre_base;
                        $handle->image_resize         = true;
                        $handle->image_x              = 200;
                        $handle->image_y              = 200;
                        $handle->process('../Recursos/Img/Marcas/');
                        if ($handle->processed) {
                            //echo 'image resized';
                            $handle->clean();
                        } else {
                            echo 'error : ' . $handle->error;
                        }
                    }

                    $avatar_actual=$marca->objetos[0]->logo;
                    if($avatar_actual!='marca_defecto.png'){
                        unlink('../Recursos/Img/Marcas/'.$avatar_actual);
                    }
                    $img_mensaje=$nombre_logo.'.'.$extension;
                }else{
                    $img_mensaje=$marca->objetos[0]->logo;
                }

                $marca->editar_marca($id_marca,$editar_marca,$editar_desc,$nombre_logo.'.'.$extension);

                $descripcion = 'Edición de datos, '.$datos_editados;
                $historial->crear_historial($descripcion,1,7,$id_usuario);

                //Mensaje para usuario administrador
                $modelo_usuario->buscar_administrador();
                $modelo_mensaje->crear_mensaje($id_usuario);
                $modelo_mensaje->ultimo_mensaje();
                $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
                $nombre_usuario = $_SESSION['nombre'];

                foreach($modelo_usuario->objetos as $objeto){
                    $asunto = 'Marca del sistema editada.';
                    $contenido2 = "$cambios_mensaje";
                    $mensaje = '
                        <div class="card card-widget widget-user">
                            <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                                <h3 class="widget-user-username">'.$editar_marca.'</h3>
                                <h5 class="widget-user-desc">'.$editar_desc.'</h5>
                            </div>
                            <div class="widget-user-image">
                                <img class="img-circle elevation-2" src="../../Recursos/Img/Marcas/'.$img_mensaje.'" alt="Imagen Marca">
                            </div>
                            <div class="card-footer">
                                <div class="row">
                                    <div class="col-sm-6 border-right">
                                        <div class="description-block">
                                            <span class="description-text">Hola '.$objeto->nombres.' '.$objeto->apellidos.'</span>
                                            <h5 class="description-header">La marca fue modificada por:</h5>
                                            <span class="description-text">'.$nombre_usuario.'</span>
                                        </div>
                                    </div>
                                    <div class="col-sm-6 border-right">
                                        <div class="description-block">
                                            <h5 class="description-header">Mensaje:</h5>
                                            <span class="">'.$contenido2.'</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ';
                    $modelo_destino->enviar_mensaje($asunto,$mensaje,$objeto->id,$id_mensaje);
                }

                $mensaje = 'cambio';
            }else{
                $mensaje = 'sin cambio';
            }
            $json = array(
                'mensaje'=>$mensaje,
                'marca'=>$editar_marca,
                'desc_marca'=>$editar_desc,
                'logo'=>$nombre_logo.'.'.$extension
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='eliminar_marca'){
        $id_usuario = $_SESSION['id'];
        $nombre = $_POST['nombre'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_marca = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_marca)){
            $marca->elimar_marca($id_marca);
            $descripcion = 'Se eliminó la marca: '.$nombre;
            $historial->crear_historial($descripcion,3,7,$id_usuario);

            //Mensaje para usuario administrador
            $modelo_usuario->buscar_administrador();
            $modelo_mensaje->crear_mensaje($id_usuario);
            $modelo_mensaje->ultimo_mensaje();
            $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
            $nombre_usuario = $_SESSION['nombre'];

            foreach($modelo_usuario->objetos as $objeto){
                $asunto = 'Marca eliminada del sistema.';
                $contenido2 = "Hola $objeto->nombres $objeto->apellidos. $descripcion";
                $mensaje = '
                    <div class="card card-widget widget-user">
                        <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                            <h3 class="widget-user-username"></h3>
                            <h5 class="widget-user-desc"></h5>
                        </div>
                        <div class="widget-user-image">
                            <img class="img-circle elevation-2" src="../../Recursos/Img/Marcas/marca_defecto.png" alt="Imagen Marca">
                        </div>
                        <div class="card-footer">
                            <div class="row">
                                <div class="col-sm-6 border-right">
                                    <div class="description-block">
                                        <h5 class="description-header">La marca fue eliminada por:</h5>
                                        <span class="description-text">'.$nombre_usuario.'</span>
                                    </div>
                                </div>
                                <div class="col-sm-6 border-right">
                                    <div class="description-block">
                                        <h5 class="description-header">Mensaje:</h5>
                                        <span class="">'.$contenido2.'</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ';
                $modelo_destino->enviar_mensaje($asunto,$mensaje,$objeto->id,$id_mensaje);
            }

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