<?php

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/notificaciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/marca.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/mensaje.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    require '../vendor/autoload.php';

    $producto = new Producto();
    $producto_tienda = new ProductoTienda();
    $historial = new Historial();
    $notificaciones = new Notificaciones();
    $tienda = new Tienda();
    $modelo_marca = new Marca();
    $modelo_usuario = new Usuario();
    $modelo_mensaje = new Mensaje();
    $modelo_destino = new Destino();
    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');

    if($_POST['funcion']=='mostrar_todos_productos'){
        $id_usuario = $_SESSION['id'];
        $en_venta = '';
        $dueño = '';
        $id_producto_tienda = '';
        $producto->mostrar_todos_productos();

        foreach($producto->objetos as $objeto){
            $en_venta = 'no';
            $dueño = 'no';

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

            $tienda->dueño_tienda($id_usuario);
            $producto_tienda->mostrar_productos($objeto->id);
            $producto_tienda->verificar_producto_venta($objeto->id);

            if(!empty($producto_tienda->objetos[0]->id)){
                $en_venta = 'si';
                if($producto_tienda->objetos[0]->estado=='I'){
                    $en_venta = 'vendido_antes';
                }
            }

            if(!empty($tienda->objetos[0]->id)){
                $dueño = 'si';
            }else{
                $dueño = 'no';
            }

            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'nombre_producto'=>$objeto->nombre_producto,
                'nombre_corto'=>$objeto->nombre_corto,
                'sku'=>$objeto->sku,
                'imagen_principal'=>$objeto->imagen_principal,
                'fecha_creacion'=>$fecha_creacion,
                'hora_creacion'=>$hora_creacion,
                'bandera_fecha_creacion'=>$bandera_fecha_creacion,
                'fecha_edicion'=>$fecha_edicion,
                'hora_edicion'=>$hora_edicion,
                'bandera_fecha_edicion'=>$bandera_fecha_edicion,
                'marca'=>$objeto->marca,
                'logo'=>$objeto->logo,
                'tipo_usuario'=>$_SESSION['tipo_usuario'],
                'en_venta'=>$en_venta,
                'dueño'=>$dueño
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='verificar_sku'){
        $sku = $_POST['value'];
        $producto->verificar_sku($sku);
        //var_dump($producto->objetos[0]->sku);
        if($producto->objetos!=null){
            //var_dump($producto->objetos[0]->sku);
            echo 'existe';
        }
    }

    if($_POST['funcion']=='guardar_productos'){
        $id_usuario = $_SESSION['id'];
        $nombre_producto = $_POST['nombre_producto'];
        $nombre_corto = $_POST['nombre_corto'];
        $sku = $_POST['sku'];

        $formateado = str_replace(" ","+",$_POST['marca']);
        $id_marca = openssl_decrypt($formateado,CODE,KEY);
        $modelo_marca->informacion_marca($id_marca);
        $nombre_marca = $modelo_marca->objetos[0]->marca;
        //echo $id_marca;

        $img = $_FILES['imagen']['name'];

        $nombre_imagen = uniqid().'-'.uniqid();
        $archivo = $nombre_imagen;
        $extension = pathinfo($img,PATHINFO_EXTENSION);
        $nombre_base = basename($archivo,'.'.$extension);

        $handle = new \Verot\Upload\Upload($_FILES['imagen']);
        if ($handle->uploaded) {
            $handle->file_new_name_body   = $nombre_base;
            $handle->image_resize         = true;
            $handle->image_x              = 500;
            $handle->image_y              = 500;
            $handle->process('../Recursos/Img/Productos/');
            if ($handle->processed) {
                $handle->clean();
            } else {
                echo 'error : ' . $handle->error;
            }
        }

        $producto->guardar_producto($nombre_producto,$nombre_corto,$sku,$nombre_imagen.'.'.$extension,$id_marca);

        $descripcion = 'Se agregó el producto: '.$nombre_producto;
        $historial->crear_historial($descripcion,2,4,$id_usuario);

        $modelo_usuario->buscar_administrador();
        $modelo_mensaje->crear_mensaje($id_usuario);
        $modelo_mensaje->ultimo_mensaje();
        $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
        $nombre_usuario = $_SESSION['nombre'];

        foreach($modelo_usuario->objetos as $objeto){
            $asunto = 'Nuevo producto agregado al sistema.';
            $contenido2 = "Hola $objeto->nombres $objeto->apellidos, el encargado de bodega $nombre_usuario ha agregado un nuevo producto.";
            $envio_mensaje = '
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 class="widget-user-username">'.$nombre_producto.'</h3>
                        <h5 class="widget-user-desc"></h5>
                    </div>
                    <div class="widget-user-image">
                        <img class="img-circle elevation-2" src="../../Recursos/Img/Productos/'.$nombre_imagen.'.'.$extension.'" alt="Imagen Producto">
                    </div>
                    <div class="card-footer">
                        <div class="row">
                            <div class="col-sm-6 border-right">
                                <div class="description-block">
                                    <h5 class="description-header">Mensaje:</h5>
                                    <span class="">'.$contenido2.'</span>
                                </div>
                            </div>
                            <div class="col-sm-6 border-right">
                                <div class="description-block">
                                    <h5 class="description-header">'.$nombre_producto.'</h5>
                                    <span class="">Marca: '.$nombre_marca.'</span> <br>
                                    <span class="">Nombre corto: '.$nombre_corto.'</span> <br>
                                    <span class="">SKU: '.$sku.'</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ';
            $modelo_destino->enviar_mensaje($asunto,$envio_mensaje,$objeto->id,$id_mensaje);

            $mensaje = 'producto_creado';
        }

        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='editar_producto'){
        $id_usuario = $_SESSION['id'];
        $mensaje = '';
        $sku_existe = '';
        $datos_editados = 'en el módulo Productos: ';
        $cambios_mensaje = 'Los datos editados fueron: ';
        $nombre_imagen = '';
        $extension = '';
        $img_mensaje = '';

        $formateado = str_replace(" ","+",$_POST['id_producto_editar']);
        $id_producto = openssl_decrypt($formateado,CODE,KEY);

        $nombre_oculto = $_POST['editar_producto_oculto'];
        $sku_oculto = $_POST['editar_sku_oculto'];
        $nombre_producto = $_POST['editar_producto'];
        $nombre_corto = $_POST['editar_nombre_corto'];
        $sku = $_POST['editar_sku'];
        $img = $_FILES['editar_imagen']['name'];

        $producto->verificar_sku($sku);
        if($producto->objetos!=null && $producto->objetos[0]->sku != $sku_oculto){
            //var_dump($producto->objetos[0]->sku);
            $sku_existe = 'sku_existe';
        }

        if(is_numeric($id_producto)){
            $producto->buscar_producto_diferente($nombre_producto,$id_producto);
            //var_dump($producto->objetos);
            if(empty($producto->objetos) && $sku_existe!="sku_existe"){
                $producto->informacion_producto($id_producto);
                //var_dump($marca);
                if($nombre_producto!=$producto->objetos[0]->nombre_producto || $img!='' 
                    || $nombre_corto!=$producto->objetos[0]->nombre_corto 
                    || $sku!=$producto->objetos[0]->sku){

                    if($nombre_producto!=$producto->objetos[0]->nombre_producto){
                        $datos_editados.=$producto->objetos[0]->nombre_producto.' cambió a '.$nombre_producto.'. ';
                        $cambios_mensaje.='El nombre del producto '.$marca->objetos[0]->nombre_producto.' cambió a '.$nombre_producto.'. ';
                    }

                    if($nombre_corto!=$producto->objetos[0]->nombre_corto){
                        $datos_editados.=$producto->objetos[0]->nombre_corto.' cambió a '.$nombre_corto.'. ';
                        $cambios_mensaje.='se cambió su nombre corto a: '.$nombre_corto.'. ';
                    }

                    if($sku!=$producto->objetos[0]->sku){
                        $datos_editados.=$producto->objetos[0]->sku.' cambió a '.$sku.'. ';
                        $cambios_mensaje.='se cambió su SKU a: '.$sku.'. ';
                    }

                    if($img!=''){
                        $datos_editados.' cambió de imágen. ';
                        //$nombre_imagen = uniqid().'-'.$img;
                        //$ruta = $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Img/Productos/'.$nombre_imagen;
                        //move_uploaded_file($_FILES['editar_imagen']['tmp_name'],$ruta);

                        $nombre_imagen = uniqid().'-'.uniqid();
                        $archivo = $nombre_imagen;
                        $extension = pathinfo($img,PATHINFO_EXTENSION);
                        $nombre_base = basename($archivo,'.'.$extension);
        
                        $handle = new \Verot\Upload\Upload($_FILES['editar_imagen']);
                        if ($handle->uploaded) {
                            $handle->file_new_name_body   = $nombre_base;
                            $handle->image_resize         = true;
                            $handle->image_x              = 500;
                            $handle->image_y              = 500;
                            $handle->process('../Recursos/Img/Productos/');
                            if ($handle->processed) {
                                //echo 'image resized';
                                $handle->clean();
                            } else {
                                echo 'error : ' . $handle->error;
                            }
                        }

                        $img_actual = $producto->objetos[0]->imagen_principal;
                        if($img_actual!='producto_defecto.png'){
                            unlink($_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Img/Productos/'.$img_actual);
                        }
                        $img_mensaje=$nombre_imagen.'.'.$extension;
                        $notificaciones->cambiar_imagen_notificacion($nombre_producto,$nombre_imagen.'.'.$extension);
                    }else{
                        $img_mensaje=$producto->objetos[0]->imagen_principal;
                    }

                    $producto->editar_producto($id_producto,$nombre_producto,$nombre_corto,$sku,$nombre_imagen.'.'.$extension);
                    $descripcion = 'Se modificó el producto: '.$nombre_producto.' '.$datos_editados;
                    $historial->crear_historial($descripcion,1,4,$id_usuario);

                    //Mensaje para usuario administrador
                    $modelo_usuario->buscar_administrador();
                    $modelo_mensaje->crear_mensaje($id_usuario);
                    $modelo_mensaje->ultimo_mensaje();
                    $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
                    $nombre_usuario = $_SESSION['nombre'];

                    foreach($modelo_usuario->objetos as $objeto){
                        $asunto = 'Producto del sistema editado.';
                        $contenido2 = "$cambios_mensaje";
                        $mensaje = '
                            <div class="card card-widget widget-user">
                                <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                                    <h3 class="widget-user-username">'.$nombre_producto.'</h3>
                                    <h5 class="widget-user-desc">'.$sku.'</h5>
                                </div>
                                <div class="widget-user-image">
                                    <img class="img-circle elevation-2" src="../../Recursos/Img/Productos/'.$img_mensaje.'" alt="Imagen Marca">
                                </div>
                                <div class="card-footer">
                                    <div class="row">
                                        <div class="col-sm-6 border-right">
                                            <div class="description-block">
                                                <span class="description-text">Hola '.$objeto->nombres.' '.$objeto->apellidos.'</span>
                                                <h5 class="description-header">El producto fue modificado por:</h5>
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

                    $mensaje = 'success';
                }else{
                    $mensaje = 'danger';
                }
                $nombre_oculto = $nombre_corto;
            }else{
                $mensaje = 'error_producto';
            }

            $json = array(
                'mensaje'=>$mensaje,
                'nombre_producto'=>$nombre_oculto,
                'img'=>$nombre_imagen.'.'.$extension
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='eliminar_producto'){
        $id_usuario = $_SESSION['id'];
        $nombre = $_POST['nombre'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_producto = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_producto)){
            $producto->eliminar_producto($id_producto);
            $descripcion = 'Se eliminó el producto: '.$nombre;
            $historial->crear_historial($descripcion,3,4,$id_usuario);

            //Mensaje para usuario administrador
            $modelo_usuario->buscar_administrador();
            $modelo_mensaje->crear_mensaje($id_usuario);
            $modelo_mensaje->ultimo_mensaje();
            $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
            $nombre_usuario = $_SESSION['nombre'];

            foreach($modelo_usuario->objetos as $objeto){
                $asunto = 'Producto eliminado del sistema.';
                $contenido2 = "Hola $objeto->nombres $objeto->apellidos. $descripcion";
                $mensaje = '
                    <div class="card card-widget widget-user">
                        <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                            <h3 class="widget-user-username"></h3>
                            <h5 class="widget-user-desc"></h5>
                        </div>
                        <div class="widget-user-image">
                            <img class="img-circle elevation-2" src="../../Recursos/Img/Productos/producto_defecto.png" alt="Imagen Marca">
                        </div>
                        <div class="card-footer">
                            <div class="row">
                                <div class="col-sm-6 border-right">
                                    <div class="description-block">
                                        <h5 class="description-header">El producto fue eliminado por:</h5>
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

    if($_POST['funcion']=='informacion_producto'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_SESSION['id_producto']);
        $id_producto = openssl_decrypt($formateado,CODE,KEY);
        //var_dump($id_producto);
        if(is_numeric($id_producto)){
            $producto->informacion_producto($id_producto);
            //var_dump($producto->objetos[0]->id_marca);
            $modelo_marca->informacion_marca($producto->objetos[0]->id_marca);
    
            $json[]=array(
                'id'=>openssl_encrypt($producto->objetos[0]->id,CODE,KEY),
                'nombre_producto'=>$producto->objetos[0]->nombre_producto,
                'nombre_corto'=>$producto->objetos[0]->nombre_corto,
                'sku'=>$producto->objetos[0]->sku,
                'imagen_principal'=>$producto->objetos[0]->imagen_principal,
                'marca'=>$modelo_marca->objetos[0]->marca,
                'logo'=>$modelo_marca->objetos[0]->logo
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }
?>