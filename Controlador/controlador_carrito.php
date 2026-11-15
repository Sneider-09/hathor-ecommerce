<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/carrito.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tallas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/guias.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/pedidos.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/mensaje.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    require '../vendor/autoload.php';

    $producto_tienda = new ProductoTienda();
    $modelo_carrito = new Carrito();
    $modelo_tallas = new Tallas();
    $modelo_guias = new Guias();
    $modelo_pedidos = new Pedidos();
    $modelo_usuario = new Usuario();
    $modelo_mensaje = new Mensaje();
    $modelo_destino = new Destino();
    $historial = new Historial();

    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');


    if($_POST['funcion']=='agregar_carrito'){
        $id_usuario = $_SESSION['id'];
        $mensaje = '';

        $valoresCapturados = $_POST['valoresCapturados'];
        $datos = json_decode($valoresCapturados, true);
        //var_dump($valoresCapturados);
        $id_talla = '';

        foreach ($datos as $conjunto) {
            //var_dump($conjunto);
            foreach ($conjunto as $nombreCampo => $valorCampo) {
                //var_dump($nombreCampo.' '.$valorCampo);
                $cantidad = '';

                if (strpos($nombreCampo, "talla_elegida") !== false) {
                    $formateado = str_replace(" ","+",$valorCampo);
                    $id_talla = openssl_decrypt($formateado,CODE,KEY);
                    //var_dump('Id talla: ',$id_talla);

                } elseif (strpos($nombreCampo, "cantidad_elegida") !== false) {
                    $cantidad = $valorCampo;
                    //var_dump('Cantidad: ',$cantidad);
                }

                if($id_talla!='' && $cantidad!=''){
                    //var_dump('Id talla: ',$id_talla);
                    //var_dump('Cantidad: ',$cantidad);
                    $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
                    $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
                    //var_dump($id_producto_tienda);

                    if(is_numeric($id_talla)){
                        if(is_numeric($id_producto_tienda)){
                            $producto_tienda->mostrar_productos($id_producto_tienda);
                            $titulo = $producto_tienda->objetos[0]->producto;
                            //echo $id_talla.' '.$id_producto_tienda;
                            $modelo_tallas->buscar_talla($id_talla);
                            $talla = $modelo_tallas->objetos[0]->talla;
                            //echo $talla;
                            $url = 'Vista/descripcion_productos.php?producto='.$titulo.'&&id='.$formateado;
                            
                            $modelo_carrito->agregar_carrito($talla,$cantidad,$url,$id_producto_tienda,$id_usuario);
        
                            $descripcion = $titulo.' | Se agregó al carrito de compras.';
                            $historial->crear_historial($descripcion,2,2,$id_usuario);
                            $mensaje = 'add';
        
                        }else{
                            $mensaje = 'error';
                        }
                    }else{
                        $mensaje = 'error';
                    }
                }
            }
        }

        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;

        
    }

    if($_POST['funcion']=='mostrar_carrito'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $modelo_carrito->mostrar_carrito($id_usuario);
            //var_dump($carrito);

            $json = array();
            foreach ($modelo_carrito->objetos as $objeto){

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
                    'url'=>$objeto->url,
                    'fecha'=>$fecha,
                    'hora'=>$hora,
                    'bandera_fecha'=>$bandera_fecha,
                    'titulo'=>$objeto->titulo,
                    'imagen'=>$objeto->imagen,
                    'precio_descuento'=>$objeto->precio_descuento,
                    'precio'=>$objeto->precio
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'sin sesion';
        }
    }

    if($_POST['funcion']=='mostrar_todos_carrito'){
        $guia = '';
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];

            $modelo_carrito->mostrar_todos_carrito($id_usuario);
            //var_dump($modelo_carrito);

            $json = array();
            foreach ($modelo_carrito->objetos as $objeto){

                $fecha_hora = date_create($objeto->fecha_creacion);
                $hora = $fecha_hora->format('H:i:s');
                $fecha = date_format($fecha_hora,'d-m-Y');
    
                if($fecha_actual == $fecha){
                    //La fecha es de hoy
                    $bandera_fecha = '1';
                }else{
                    $bandera_fecha = '0';
                }

                $modelo_guias->buscar_guia($objeto->id);
                //var_dump($modelo_guias->objetos[0]);
                if(!empty($modelo_guias->objetos)){
                    //var_dump('Guia');
                    $guia = $modelo_guias->objetos[0]->img_guia;
                   
                }else{
                    //var_dump('Sin Guia');
                    $guia = 'NA';
                }

                $json[] = array(
                    'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                    'url'=>$objeto->url,
                    'talla'=>$objeto->talla,
                    'pares'=>$objeto->disponibles,
                    'fecha'=>$fecha,
                    'hora'=>$hora,
                    'estado'=>$objeto->estado,
                    'bandera_fecha'=>$bandera_fecha,
                    'titulo'=>$objeto->titulo,
                    'id_producto_tienda'=>openssl_encrypt($objeto->id_producto_tienda,CODE,KEY),
                    'imagen'=>$objeto->imagen,
                    'descuento'=>$objeto->descuento,
                    'envio'=>$objeto->envio,
                    'precio_descuento'=>$objeto->precio_descuento,
                    'guia'=>$guia,
                    'precio'=>$objeto->precio
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'sin sesion';
        }
    }

    if($_POST['funcion']=='mostrar_carrito_pagado'){
        $guia = '';
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];

            $modelo_carrito->mostrar_carrito_pagado($id_usuario);
            //var_dump($modelo_carrito);

            $json = array();
            foreach ($modelo_carrito->objetos as $objeto){

                $fecha_hora = date_create($objeto->fecha_creacion);
                $hora = $fecha_hora->format('H:i:s');
                $fecha = date_format($fecha_hora,'d-m-Y');
    
                if($fecha_actual == $fecha){
                    //La fecha es de hoy
                    $bandera_fecha = '1';
                }else{
                    $bandera_fecha = '0';
                }

                $modelo_guias->buscar_guia($objeto->id);
                $modelo_pedidos->buscar_numero_pedido($objeto->id);
                //var_dump($modelo_guias->objetos[0]);
                if(!empty($modelo_guias->objetos)){
                    //var_dump('Guia');
                    $guia = $modelo_guias->objetos[0]->img_guia;
                   
                }else{
                    //var_dump('Sin Guia');
                    $guia = 'NA';
                }

                $json[] = array(
                    'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                    'url'=>$objeto->url,
                    'talla'=>$objeto->talla,
                    'pares'=>$objeto->disponibles,
                    'fecha'=>$fecha,
                    'hora'=>$hora,
                    'estado'=>$objeto->estado,
                    'bandera_fecha'=>$bandera_fecha,
                    'titulo'=>$objeto->titulo,
                    'imagen'=>$objeto->imagen,
                    'descuento'=>$objeto->descuento,
                    'envio'=>$objeto->envio,
                    'precio_descuento'=>$objeto->precio_descuento,
                    'guia'=>$guia,
                    'numero_pedido'=>$modelo_pedidos->objetos[0]->numero_pedido,
                    'precio'=>$objeto->precio
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'sin sesion';
        }
    }

    if($_POST['funcion']=='mostrar_metodos_pago'){
        $guia = '';
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $precio_total = 0;

            $modelo_carrito->pares_precio_total($id_usuario);
            $pares_totales = $modelo_carrito->objetos[0]->pares_totales;
            $subtotal = $modelo_carrito->objetos[0]->subtotal;
            $total = $modelo_carrito->objetos[0]->total;
            $descuento = $modelo_carrito->objetos[0]->descuento;
            //Var_dump($precio_total);

            $iva = $total * (19/100);
            $total_pagar = $total + $iva;

            $json = array();
            $json[] = array(
                'pares_totales'=>$pares_totales,
                'subtotal'=>$subtotal,
                'descuento'=>$descuento,
                'total'=>$total,
                'iva'=>$iva,
                'total_pagar'=>$total_pagar,
                'nombre_tienda'=>$modelo_carrito->objetos[0]->nombre_tienda,
                'direccion_tienda'=>$modelo_carrito->objetos[0]->direccion_tienda,
                'imagen_tienda'=>$modelo_carrito->objetos[0]->imagen_tienda
            );

            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'sin sesion';
        }
    }

    if($_POST['funcion']=='eliminar_carrito'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $id_carrito_encriptado = $_POST['id_carrito'];        
            $formateado = str_replace(" ","+",$id_carrito_encriptado);
            $id_carrito = openssl_decrypt($formateado,CODE,KEY);

            $formateado = str_replace(" ","+",$_POST['id_producto_tienda']);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
            //var_dump($id_producto_tienda);

            $mensaje = '';

            if(is_numeric($id_carrito)){
                $modelo_carrito->remover_carrito($id_carrito);

                $producto_tienda->mostrar_productos($id_producto_tienda);
                $titulo = $producto_tienda->objetos[0]->producto;

                $descripcion = $titulo.' | Se eliminó del carrito de compras.';
                $historial->crear_historial($descripcion,3,2,$id_usuario);
                
                $mensaje = 'carrito_eliminado';
            }else{
                $mensaje = 'error';
            }

            $json = array(
                'mensaje'=>$mensaje
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            echo 'sin sesion';
        }
    }

    if($_POST['funcion']=='mostrar_compras'){
        date_default_timezone_set('America/Bogota');
        $fecha_actual = date('d-m-Y');
        $id_usuario = $_SESSION['id'];
        $modelo_carrito->mostrar_compras($id_usuario);
        //var_dump($modelo_carrito);

        $bandera_fecha = '';
        $bandera ='';
        $contador = 0;
        $fechas = array();
        foreach($modelo_carrito->objetos as $objeto){
            $fecha_hora = date_create($objeto->fecha_creacion);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');
            //echo $hora.' '.$fecha.'---';

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha = '1';
            }else{
                $bandera_fecha = '0';
            }

            if($fecha!=$bandera){
                $contador++;
                $bandera = $fecha;
            }

            if($contador==3){
                $fechas[$contador-1][] = array(
                    'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                    'url'=>$objeto->url,
                    'fecha'=>$fecha,
                    'hora'=>$hora,
                    'bandera_fecha'=>$bandera_fecha,
                    'titulo'=>$objeto->titulo,
                    'imagen'=>$objeto->imagen,
                    'precio_descuento'=>$objeto->precio_descuento,
                    'nombre_tienda'=>$objeto->nombre_tienda,
                    'descripcion_tienda'=>$objeto->descripcion_tienda,
                    'direccion_tienda'=>$objeto->direccion_tienda,
                    'imagen_tienda'=>$objeto->imagen_tienda,
                    'precio'=>$objeto->precio
                );
            }else{
                if($contador==4){
                    break;
                }else{
                    $fechas[$contador-1][] = array(
                        'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                        'url'=>$objeto->url,
                        'fecha'=>$fecha,
                        'hora'=>$hora,
                        'bandera_fecha'=>$bandera_fecha,
                        'titulo'=>$objeto->titulo,
                        'imagen'=>$objeto->imagen,
                        'precio_descuento'=>$objeto->precio_descuento,
                        'nombre_tienda'=>$objeto->nombre_tienda,
                        'descripcion_tienda'=>$objeto->descripcion_tienda,
                        'direccion_tienda'=>$objeto->direccion_tienda,
                        'imagen_tienda'=>$objeto->imagen_tienda,
                        'precio'=>$objeto->precio
                    );
                }
            }
        }
        $jsonstring = json_encode($fechas);
        echo $jsonstring;
    }

    if($_POST['funcion']=='guardar_pago'){
        $id_usuario = $_SESSION['id'];
        $numero_pedido = 'Factura_' . date('YmdHis');
        $logo = $_FILES['img_comprobante']['name'];
        
        $nombre_logo = uniqid().'-'.uniqid();
        $archivo = $nombre_logo;
        $extension = pathinfo($logo,PATHINFO_EXTENSION);
        $nombre_base = basename($archivo,'.'.$extension);

        $handle = new \Verot\Upload\Upload($_FILES['img_comprobante']);
        if ($handle->uploaded) {
            $handle->file_new_name_body   = $nombre_base;
            $handle->image_resize         = true;
            $handle->image_x              = 600;
            $handle->image_y              = 700;
            $handle->process('../Recursos/Img/Comprobantes/');
            if ($handle->processed) {
                //echo 'image resized';
                $handle->clean();
            } else {
                echo 'error : ' . $handle->error;
            }
        }

        $modelo_carrito->pares_precio_total($id_usuario);
        $pares_totales = $modelo_carrito->objetos[0]->pares_totales;
        $subtotal = $modelo_carrito->objetos[0]->subtotal;
        $total = $modelo_carrito->objetos[0]->total;
        $descuento = $modelo_carrito->objetos[0]->descuento;

        $iva = $total * (19/100);
        $total_pagar = $total + $iva;

        $modelo_carrito->mostrar_todos_carrito($id_usuario);
        $producto;
        $id_producto_tienda;
        $id_carrito;
        $precio_descuento;
        $disponibles;
        $talla;

        $json = array();
        //var_dump($numero_pedido);
        foreach ($modelo_carrito->objetos as $objeto){
            $producto = $objeto->titulo;
            $id_producto_tienda = $objeto->id_producto_tienda;
            $id_carrito = $objeto->id;
            $precio_descuento = $objeto->precio_descuento;
            $disponibles = $objeto->disponibles;
            $talla = $objeto->talla;

            $estado = "P";
            $modelo_carrito->actualizar_estado_carrito($id_carrito,$estado);
           $modelo_pedidos->guardar_pago($id_carrito,$total_pagar,$nombre_logo.'.'.$extension,$numero_pedido);
           $modelo_tallas->restar_stock($id_producto_tienda,$disponibles,$talla);
        }

        //Mensaje para usuario Vendedor
        $modelo_usuario->buscar_vendedor();
        $modelo_mensaje->crear_mensaje($id_usuario);
        $modelo_mensaje->ultimo_mensaje();
        $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
        $nombre_usuario = $_SESSION['nombre'];

        foreach($modelo_usuario->objetos as $objeto){
            $asunto = 'Nuevo pedido';
            $contenido2 = "Hola $objeto->nombres $objeto->apellidos, por favor revisa los pedidos para que puedan ser despachados.";
            $mensaje = '
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 class="widget-user-username">¡Una nueva venta!</h3>
                    </div>
                    <div class="widget-user-image">
                        <img class="img-circle elevation-2" src="../../Recursos/Img/Comprobantes/comprobante_defecto.png" alt="Imagen Marca">
                    </div>
                    <div class="card-footer">
                        <div class="row">
                            <div class="col-sm-6 border-right">
                                <div class="description-block">
                                    <h5 class="description-header">Mensaje:</h5>
                                    <span class="description-text">'.$contenido2.'</span>
                                </div>
                            </div>
                            <div class="col-sm-6 border-right">
                            <div class="description-block">
                                <h5 class="description-header">Pares vendidos'.$pares_totales.'</h5>
                                <span class="">Subtotal: '.$subtotal.'</span> <br>
                                <span class="">Descuento: '.$descuento.'</span> <br>
                                <span class="">Total: '.$total.'</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
            ';
            $descripcion = 'Ha realizado un pedido con el valor de: '.$total;
            $historial->crear_historial($descripcion,2,2,$id_usuario);
            $modelo_destino->enviar_mensaje($asunto,$mensaje,$objeto->id,$id_mensaje);
            $mensaje = 'pago_creado';
        }

        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>