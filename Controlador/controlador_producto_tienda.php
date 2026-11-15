<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/comentarios.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/imagenes.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/caracteristica.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/preguntas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/respuestas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/notificaciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/favoritos.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_subcategoria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/ventas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tallas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/empleados.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/mensaje.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/fecha_cumple.php';

    $producto_tienda = new ProductoTienda();
    $comentarios = new Comentarios();
    $imagenes = new Imagenes();
    $modelo_tienda = new Tienda();
    $caracteristica = new Caracteristica();
    $pregunta = new Preguntas();
    $respuesta = new Respuestas;
    $notificacion = new Notificaciones();
    $favorito = new Favoritos();
    $modelo_producto_subcategoria = new ProductoSubcategoria();
    $ventas = new Ventas();
    $historial = new Historial();
    $modelo_tallas = new Tallas();
    $modelo_producto = new Producto();
    $modelo_empleados = new Empleados();
    $modelo_destino = new Destino();
    $modelo_mensaje= new Mensaje();
    $modelo_usuario = new Usuario();
    $modelo_fecha_cumple = new FechaCumple();

    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');
    $bandera_fecha = '';

    if($_POST['funcion']=='mostrar_productos'){
        $producto_tienda->mostrar_productos();
        //var_dump($producto_tienda->objetos);
        $json = array();
        foreach($producto_tienda->objetos as $objeto){
            $comentarios->promedio_calificaciones($objeto->id);
            $modelo_producto_subcategoria->mostrar_clasificacion($objeto->id);

            foreach($modelo_producto_subcategoria->objetos as $objetoC){
                $subcategoria = $objetoC->subcategoria;
                $categoria = $objetoC->categoria;
                //var_dump($subcategoria);
            }
            //$precio = $objeto->precio;
            //$precioFormateado = number_format($precio, 2);

            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'producto'=>$objeto->producto,
                'imagen'=>$objeto->imagen,
                'marca'=>$objeto->marca,
                'logo'=>$objeto->logo,
                'calificacion'=>number_format($comentarios->objetos[0]->promedio),
                'envio'=>$objeto->envio,
                'precio'=>$objeto->precio,
                'garantia'=>$objeto->garantia,
                'stock'=>$objeto->stock,
                'fecha_creacion'=>$objeto->fecha_creacion,
                'fecha_edicion'=>$objeto->fecha_edicion,
                'descuento'=>$objeto->descuento,
                'precio_descuento'=>$objeto->precio_descuento,
                'categoria'=>$categoria,
                'subcategoria'=>$subcategoria
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='verificar_productos'){
        $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
        //echo $_SESSION['confirmar-producto'];
        //echo $id_producto_tienda;
        if(is_numeric($id_producto_tienda)){
            if(!empty($_SESSION['noti'])){
                //Cambiar estado de notificacion
                $noti_formateado = str_replace(" ","+",$_SESSION['noti']);
                $id_noti = openssl_decrypt($noti_formateado,CODE,KEY);
                if(is_numeric($id_noti)){
                    $notificacion->abrir_cerrar($id_noti);
                    unset($_SESSION['noti']);
                }
            }

            $producto_tienda->mostrar_productos($id_producto_tienda);
            //var_dump($producto_tienda);

            $id_producto = $producto_tienda->objetos[0]->id_producto;
            $producto = $producto_tienda->objetos[0]->producto;
            $sku = $producto_tienda->objetos[0]->sku;
            $imagen = $producto_tienda->objetos[0]->imagen;
            $marca = $producto_tienda->objetos[0]->marca;
            $envio = $producto_tienda->objetos[0]->envio;
            $precio = $producto_tienda->objetos[0]->precio;
            $stock = $producto_tienda->objetos[0]->stock;
            $disponibles = $producto_tienda->objetos[0]->disponibles;
            $garantia = $producto_tienda->objetos[0]->garantia;
            $descuento = $producto_tienda->objetos[0]->descuento;
            $precio_descuento = $producto_tienda->objetos[0]->precio_descuento;
            $id_tienda = $producto_tienda->objetos[0]->id_tienda;
            $direccion_tienda = $producto_tienda->objetos[0]->direccion;
            $tienda = $producto_tienda->objetos[0]->tienda;
            $id_usuario = $producto_tienda->objetos[0]->id_usuario;
            $nombre_usuario = $producto_tienda->objetos[0]->nombre_usuario;
            $avatar = $producto_tienda->objetos[0]->avatar;

            $comentarios->promedio_calificaciones($id_producto_tienda);
            $calificacion = $comentarios->objetos[0]->promedio;

            $imagenes->mostrar_imagenes($id_producto_tienda);
            //var_dump($producto_tienda);
            $imagenes_producto = array();
            //var_dump($id_producto_tienda);
            foreach($imagenes->objetos as $objeto){
                $imagenes_producto[]=array(
                    'id'=>$objeto->id,
                    'nombre_imagen'=>$objeto->nombre_imagen
                );
            }

            $modelo_tienda->numero_comentarios($id_tienda);
            $comentarios->numero_comentarios($id_producto_tienda);
            $numero_comentarios = $modelo_tienda->objetos[0]->numero_comentarios;
            $calificacion_tienda = $modelo_tienda->objetos[0]->calificacion_tienda;
            //var_dump($producto_tienda);

            $caracteristica->mostrar_caracteristicas($id_producto_tienda);
            //var_dump($producto_tienda);
            $caracteristicas = array();
            foreach($caracteristica->objetos as $objeto){
                $caracteristicas[]=array(
                    'id'=>$objeto->id,
                    'titulo'=>$objeto->titulo,
                    'descripcion'=>$objeto->descripcion
                );
            }
            //var_dump($producto_tienda);   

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
                }else if($_SESSION['tipo_usuario'] != 5){
                    $bandera = '3';
                }else{
                    //Usuario cliente => Hacer preguntas
                    $bandera = '2';
                }
            }else{
                //Usuario sin sesion => Ver preguntas y respuestas hechas
                $bandera = '0';
            }

            $json=array(
                'id'=>$id_producto_tienda,
                'producto'=>$producto,
                'sku'=>$sku,
                'imagen'=>$imagen, 
                'marca'=>$marca,
                'envio'=>$envio,
                'precio'=>$precio,
                'stock'=>$stock,
                'disponibles'=>$disponibles,
                'garantia'=>$garantia,
                'descuento'=>$descuento,
                'precio_descuento'=>$precio_descuento,
                'calificacion'=>number_format($calificacion),
                'direccion_tienda'=>$direccion_tienda,
                'numero_comentarios'=>$numero_comentarios,
                'comentarios_producto'=>$comentarios->objetos[0]->numero_comentarios,
                'calificacion_tienda'=>number_format($calificacion_tienda),
                'tienda'=>$tienda,
                'bandera'=>$bandera,
                'id_usuario'=>$id_usuario,
                'nombre_usuario'=>$nombre_usuario,
                'avatar'=>$avatar,
                'usuario_sesion'=>$usuario_sesion,
                'avatar_sesion'=>$avatar_sesion,
                'imagenes'=>$imagenes_producto,
                'caracteristicas'=>$caracteristicas
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='total_ventas'){
        $modelo_tienda->dueño_tienda($_SESSION['id']);
        $ventas->total_ventas($modelo_tienda->objetos[0]->id);
        //var_dump($ventas);
        $json = array(
            'ventas'=>$ventas->objetos[0]->num,
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_grafica'){
        $ventas->ventas();
        //var_dump($ventas);
        foreach($ventas->objetos as $objeto){
            $json[] = array(
                'cantidad'=>$objeto->cantidad,
                'fecha'=>$objeto->fecha_creacion,
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_grafica_productos_vendidos'){
        $id_usuario = $_SESSION['id'];
        $modelo_tienda->dueño_tienda($id_usuario);
        //var_dump($modelo_tienda->objetos[0]->id);
        $ventas->productos_vendidos($modelo_tienda->objetos[0]->id);
        //var_dump($ventas->objetos);
        $json = array();
        foreach ($ventas->objetos as $objeto) {

            $json[] = array(
                'id_producto_tienda' =>openssl_encrypt($objeto->id_producto_tienda,CODE,KEY),
                'nombre_producto' => $objeto->producto,
                'precio_total' => $objeto->precio_total,
            );
        }
        
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_ventas'){
        $modelo_tienda->dueño_tienda($_SESSION['id']);
        $ventas->mostrar_ventas($modelo_tienda->objetos[0]->id);
        //var_dump($ventas);
        $json = array();
        foreach($ventas->objetos as $objeto){

            $fecha_hora = date_create($objeto->fecha_compra);
            $hora = $fecha_hora->format('H:i:s');
            $fecha = date_format($fecha_hora,'d-m-Y');

            if($fecha_actual == $fecha){
                //La fecha es de hoy
                $bandera_fecha = '1';
            }else{
                $bandera_fecha = '0';
            }

            $total = $objeto->precio_producto * $objeto->cantidad;

            $json[]=array(
                'id_comprador'=>openssl_encrypt($objeto->id_comprador,CODE,KEY),
                'producto'=>$objeto->producto,
                'fecha'=>$fecha,
                'hora'=>$hora,
                'bandera_fecha'=>$bandera_fecha,
                'imagen'=>$objeto->imagen,
                'cantidad'=>$objeto->cantidad,
                'stock'=>$objeto->stock,
                'precio'=>$total,
                'precio_producto'=>$objeto->precio_producto,
                'descuento'=>$objeto->descuento,
                'comprador'=>$objeto->nombre_comprador.' '.$objeto->apellidos_comprador,
                'avatar_comprador'=>$objeto->avatar_comprador
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='total_clientes'){
        $modelo_tienda->dueño_tienda($_SESSION['id']);
        $ventas->total_clientes($modelo_tienda->objetos[0]->id);
        //var_dump($ventas);
        $json = array(
            'clientes'=>$ventas->objetos[0]->num,
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_clientes'){
        $modelo_tienda->dueño_tienda($_SESSION['id']);
        $fecha_cumple = '';
        $ventas->mostrar_clientes($modelo_tienda->objetos[0]->id);
        //var_dump($ventas);

        $json = array();
        foreach($ventas->objetos as $objeto){
            $modelo_fecha_cumple->mostrar_fechas_cumple($objeto->num);
            if(!empty($modelo_fecha_cumple->objetos)){
                $fecha_cumple = $modelo_fecha_cumple->objetos[0]->fecha;
            }else{
                $fecha_cumple = "NA";
            }
            //var_dump($fecha_cumple);

            $json[]=array(
                'nombre'=>$objeto->nombres.' '.$objeto->apellidos,
                'email'=>$objeto->email,
                'telefono'=>$objeto->telefono,
                'avatar'=>$objeto->avatar,
                'fecha_cumple'=>$fecha_cumple,
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='total_productos'){
        $id_usuario = $_SESSION['id'];
        $modelo_tienda->dueño_tienda($id_usuario);
        //var_dump($modelo_tienda->objetos[0]->id);
        $ventas->total_producto_vendidos($modelo_tienda->objetos[0]->id);
        //var_dump($ventas);
        $json = array(
            'productos'=>$ventas->objetos[0]->num,
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='producto_mas_vendido'){
        $id_usuario = $_SESSION['id'];
        $modelo_tienda->dueño_tienda($id_usuario);
        //var_dump($modelo_tienda->objetos[0]->id);
        $ventas->producto_mas_vendido($modelo_tienda->objetos[0]->id);
        //var_dump($ventas->objetos);
        $json = array();
        foreach ($ventas->objetos as $objeto) {

            $json[] = array(
                'id_producto_tienda' =>openssl_encrypt($objeto->id_producto_tienda,CODE,KEY),
                'nombre_producto' => $objeto->producto,
                'precio_total' => $objeto->precio_total,
                'cantidad_total' => $objeto->cantidad_total,
                'imagen' => $objeto->imagen,
            );
        }
        
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='producto_mayor_ingresos'){
        $id_usuario = $_SESSION['id'];
        $modelo_tienda->dueño_tienda($id_usuario);
        //var_dump($modelo_tienda->objetos[0]->id);
        $ventas->producto_mayor_ingresos($modelo_tienda->objetos[0]->id);
        //var_dump($ventas->objetos);
        $json = array();
        foreach ($ventas->objetos as $objeto) {

            $json[] = array(
                'id_producto_tienda' =>openssl_encrypt($objeto->id_producto_tienda,CODE,KEY),
                'nombre_producto' => $objeto->producto,
                'precio_total' => $objeto->precio_total,
                'cantidad_total' => $objeto->cantidad_total,
                'imagen' => $objeto->imagen,
            );
        }
        
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='ingresos_todos_productos'){
        $id_usuario = $_SESSION['id'];
        $modelo_tienda->dueño_tienda($id_usuario);
        //var_dump($modelo_tienda->objetos[0]->id);
        $ventas->productos_vendidos($modelo_tienda->objetos[0]->id);
        //var_dump($ventas->objetos);
        $json = array();
        foreach ($ventas->objetos as $objeto) {

            $json[] = array(
                'id_producto_tienda' =>openssl_encrypt($objeto->id_producto_tienda,CODE,KEY),
                'nombre_producto' => $objeto->producto,
                'precio_total' => $objeto->precio_total,
                'cantidad_total' => $objeto->cantidad_total,
                'imagen' => $objeto->imagen,
            );
        }
        
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='vender_producto'){
        $mensaje = '';
        $id_tienda = '';
        $id_usuario = $_SESSION['id'];

        $formateado = str_replace(" ","+",$_SESSION['id_producto']);
        $id_producto = openssl_decrypt($formateado,CODE,KEY);

        $modelo_empleados->empleado_tienda($id_usuario);
        $modelo_tienda->dueño_tienda($id_usuario);


        if(!empty($modelo_tienda->objetos)){
            //var_dump("DUEÑO");
            $id_tienda = $modelo_tienda->objetos[0]->id;
        }else{
            //var_dump("EMPLEADO");
            $id_tienda = $modelo_empleados->objetos[0]->id_tienda;
        }

        if(is_numeric($id_producto)){
            $producto_tienda->verificar_producto_venta($id_producto,$id_tienda);
            if(!empty($producto_tienda)){
                $precio = $_POST['precio'];
                $descuento = $_POST['descuento'];
                $garantia = $_POST['garantia'];
                $nombre_producto = '';
                $imagen = '';
        
                $formateado = str_replace(" ","+",$_POST['categoria']);
                $id_categoria = openssl_decrypt($formateado,CODE,KEY);
        
                $formateado = str_replace(" ","+",$_POST['subcategoria']);
                $id_subcategoria = openssl_decrypt($formateado,CODE,KEY);
        
                $subcategoria = '';
                if($id_subcategoria=='1'){
                    $subcategoria = 'Hombre';
                }else if($id_subcategoria=='2'){
                    $subcategoria = 'Mujer';
                }else if($id_subcategoria=='3'){
                    $subcategoria = 'Niños';
                }
                
                $producto_tienda->vender_producto($precio,$descuento,$garantia,$id_producto,$id_tienda);

                $producto_tienda->ultimo_producto();
                $id_producto_tienda = $producto_tienda->objetos[0]->ultimo_producto; 
                //var_dump($id_producto_tienda);
                
                $modelo_producto_subcategoria->agregar_producto_subcategoria($id_producto_tienda,$id_subcategoria,$id_categoria);

                // Redondear el precio
                $precio = round($precio / 1000) * 1000;
                // Formatear el precio como moneda
                $precio_formateado = number_format($precio, 0, ',', '.') . ' COP';

                $descripcion = 'Se puso en venta un nuevo producto.';
                $historial->crear_historial($descripcion,2,4,$id_usuario);

                $modelo_usuario->buscar_administrador();
                $modelo_mensaje->crear_mensaje($id_usuario);
                $modelo_mensaje->ultimo_mensaje();
                $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
                $nombre_usuario = $_SESSION['nombre'];
                $producto_tienda->mostrar_productos($id_producto_tienda);
                $nombre_producto = $producto_tienda->objetos[0]->producto;
                $imagen = $producto_tienda->objetos[0]->imagen;

                foreach($modelo_usuario->objetos as $objeto){
                    $asunto = 'Se puso en venta un nuevo producto.';
                    $contenido2 = "Hola $objeto->nombres $objeto->apellidos, vendedor $nombre_usuario ha puesto en venta un producto.";
                    $envio_mensaje = '
                        <div class="card card-widget widget-user">
                            <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                                <h3 class="widget-user-username">'.$nombre_producto.'</h3>
                                <h5 class="widget-user-desc"></h5>
                            </div>
                            <div class="widget-user-image">
                                <img class="img-circle elevation-2" src="../../Recursos/Img/Productos/'.$imagen.'" alt="Imagen Producto">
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
                                            <h5 class="description-header">Precio: '.$precio_formateado.'</h5>
                                            <span class="">Descuento: '.$descuento.'</span> <br>
                                            <span class="">Garantía: '.$garantia.'</span> <br>
                                            <span class="">Subcategoria: '.$subcategoria.'</span> <br>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ';
                    $modelo_destino->enviar_mensaje($asunto,$envio_mensaje,$objeto->id,$id_mensaje);
                }

                $mensaje = 'vendido';
            }else{
                $mensaje = 'inventario';
            }
        }else{
            echo 'error';
        }

        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_productos_venta'){
        $bandera_fecha_creacion = '';
        $bandera_fecha_edicion = '';
        $bandera_dueño_empleado = '';
        $id_tienda = '';
        $disponibles = 0;

        $id_usuario = $_SESSION['id'];
        $modelo_empleados->empleado_tienda($id_usuario);

        $modelo_tienda->dueño_tienda($id_usuario);


        if(!empty($modelo_tienda->objetos)){
            //var_dump("DUEÑO");
            $bandera_dueño_empleado = 'dueño';
            $id_tienda = $modelo_tienda->objetos[0]->id;
        }else{
            //var_dump("EMPLEADO");
            $bandera_dueño_empleado = 'empleado';
            $id_tienda = $modelo_empleados->objetos[0]->id_tienda;
        }

        $producto_tienda->mostrar_productos_venta($id_tienda);
            //var_dump($producto_tienda->objetos);
            $json = array();
            if(!empty($producto_tienda->objetos)){
                foreach($producto_tienda->objetos as $objeto){
                    $comentarios->promedio_calificaciones($objeto->id);
    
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
    
                    $modelo_producto_subcategoria->mostrar_clasificacion($objeto->id);
                    foreach($modelo_producto_subcategoria->objetos as $objetoC){
                        $subcategoria = $objetoC->subcategoria;
                        $categoria = $objetoC->categoria;
                        //var_dump($subcategoria);
                    }
                    $modelo_tallas->cantidad_disponible($objeto->id);
                    //var_dump($modelo_tallas->objetos[0]->disponibles);

                    if($modelo_tallas->objetos[0]->disponibles == NULL){
                        $disponibles = 0;
                    }else{
                        $disponibles = $modelo_tallas->objetos[0]->disponibles;
                    }
    
                    $json[]=array(
                        'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                        'dueño_empleado'=>$bandera_dueño_empleado,
                        'producto'=>$objeto->producto,
                        'sku'=>$objeto->sku,
                        'imagen'=>$objeto->imagen,
                        'marca'=>$objeto->marca,
                        'logo'=>$objeto->logo,
                        'calificacion'=>number_format($comentarios->objetos[0]->promedio),
                        'envio'=>$objeto->envio,
                        'precio'=>$objeto->precio,
                        'garantia'=>$objeto->garantia,
                        'stock'=>$objeto->stock,
                        'disponibles' => $disponibles,
                        'fecha_creacion'=>$fecha_creacion,
                        'hora_creacion'=>$hora_creacion,
                        'bandera_fecha_creacion'=>$bandera_fecha_creacion,
                        'fecha_edicion'=>$fecha_edicion,
                        'hora_edicion'=>$hora_edicion,
                        'bandera_fecha_edicion'=>$bandera_fecha_edicion,
                        'descuento'=>$objeto->descuento,
                        'precio_descuento'=>$objeto->precio_descuento,
                        'categoria'=>$categoria,
                        'subcategoria'=>$subcategoria,
                        'id_producto_subcategoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id,CODE,KEY),
                        'id_categoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id_categoria,CODE,KEY),
                        'id_subcategoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id_subcategoria,CODE,KEY)
                    );
                }
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;

    }

    if($_POST['funcion']=='mostrar_productos_detalles'){
        $bandera_fecha_creacion = '';
        $bandera_fecha_edicion = '';
        $bandera_dueño_empleado = '';
        $id_tienda = '';

        $id_usuario = $_SESSION['id'];
        $modelo_empleados->empleado_tienda($id_usuario);

        $modelo_tienda->dueño_tienda($id_usuario);


        if(!empty($modelo_tienda->objetos)){
            //var_dump("DUEÑO");
            $bandera_dueño_empleado = 'dueño';
            $id_tienda = $modelo_tienda->objetos[0]->id;
        }else{
            //var_dump("EMPLEADO");
            $bandera_dueño_empleado = 'empleado';
            $id_tienda = $modelo_empleados->objetos[0]->id_tienda;
        }

        $producto_tienda->mostrar_productos_venta_reciente($id_tienda);
        //var_dump($producto_tienda->objetos);
        //echo 'vacio';
        foreach($producto_tienda->objetos as $objeto){
            $comentarios->promedio_calificaciones($objeto->id);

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

            $modelo_producto_subcategoria->mostrar_clasificacion($objeto->id);
            foreach($modelo_producto_subcategoria->objetos as $objetoC){
                $subcategoria = $objetoC->subcategoria;
                $categoria = $objetoC->categoria;
                //var_dump($subcategoria);
            }

            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'dueño_empleado'=>$bandera_dueño_empleado,
                'producto'=>$objeto->producto,
                'sku'=>$objeto->sku,
                'imagen'=>$objeto->imagen,
                'marca'=>$objeto->marca,
                'logo'=>$objeto->logo,
                'calificacion'=>number_format($comentarios->objetos[0]->promedio),
                'envio'=>$objeto->envio,
                'precio'=>$objeto->precio,
                'garantia'=>$objeto->garantia,
                'stock'=>$objeto->stock,
                'fecha_creacion'=>$fecha_creacion,
                'hora_creacion'=>$hora_creacion,
                'bandera_fecha_creacion'=>$bandera_fecha_creacion,
                'fecha_edicion'=>$fecha_edicion,
                'hora_edicion'=>$hora_edicion,
                'bandera_fecha_edicion'=>$bandera_fecha_edicion,
                'descuento'=>$objeto->descuento,
                'precio_descuento'=>$objeto->precio_descuento,
                'categoria'=>$categoria,
                'subcategoria'=>$subcategoria,
                'id_producto_subcategoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id,CODE,KEY),
                'id_categoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id_categoria,CODE,KEY),
                'id_subcategoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id_subcategoria,CODE,KEY)
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_productos_retirados'){
        $bandera_fecha_creacion = '';
        $bandera_fecha_edicion = '';
        $id_usuario = $_SESSION['id'];

        $bandera_dueño_empleado = '';
        $id_tienda = '';

        $id_usuario = $_SESSION['id'];
        $modelo_empleados->empleado_tienda($id_usuario);

        $modelo_tienda->dueño_tienda($id_usuario);


        if(!empty($modelo_tienda->objetos)){
            //var_dump("DUEÑO");
            $bandera_dueño_empleado = 'dueño';
            $id_tienda = $modelo_tienda->objetos[0]->id;
        }else{
            //var_dump("EMPLEADO");
            $bandera_dueño_empleado = 'empleado';
            $id_tienda = $modelo_empleados->objetos[0]->id_tienda;
        }
        
        $producto_tienda->mostrar_productos_retirados($id_tienda);
        //var_dump($producto_tienda->objetos);
        $json = array();
        foreach($producto_tienda->objetos as $objeto){
            $comentarios->promedio_calificaciones($objeto->id);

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

            $modelo_producto_subcategoria->mostrar_clasificacion($objeto->id);
            foreach($modelo_producto_subcategoria->objetos as $objetoC){
                $subcategoria = $objetoC->subcategoria;
                $categoria = $objetoC->categoria;
                //var_dump($subcategoria);
            }

            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'dueño_empleado'=>$bandera_dueño_empleado,
                'producto'=>$objeto->producto,
                'sku'=>$objeto->sku,
                'imagen'=>$objeto->imagen,
                'marca'=>$objeto->marca,
                'logo'=>$objeto->logo,
                'calificacion'=>number_format($comentarios->objetos[0]->promedio),
                'envio'=>$objeto->envio,
                'precio'=>$objeto->precio,
                'garantia'=>$objeto->garantia,
                'stock'=>$objeto->stock,
                'fecha_creacion'=>$fecha_creacion,
                'hora_creacion'=>$hora_creacion,
                'bandera_fecha_creacion'=>$bandera_fecha_creacion,
                'fecha_edicion'=>$fecha_edicion,
                'hora_edicion'=>$hora_edicion,
                'bandera_fecha_edicion'=>$bandera_fecha_edicion,
                'descuento'=>$objeto->descuento,
                'precio_descuento'=>$objeto->precio_descuento,
                'categoria'=>$categoria,
                'subcategoria'=>$subcategoria,
                'id_producto_subcategoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id,CODE,KEY),
                'id_categoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id_categoria,CODE,KEY),
                'id_subcategoria'=>openssl_encrypt($modelo_producto_subcategoria->objetos[0]->id_subcategoria,CODE,KEY)
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_productos_bodega'){
        $bandera_fecha_creacion = '';
        $bandera_fecha_edicion = '';
        $bandera_dueño_empleado = '';
        $id_usuario = $_SESSION['id'];
        $modelo_tienda->dueño_tienda($id_usuario);
        
        if(!empty($modelo_tienda)){
            $modelo_producto->mostrar_todos_productos();
            //var_dump($producto_tienda->objetos);
            $json = array();
            foreach($modelo_producto->objetos as $objeto){
                $producto_tienda->verificar_producto_venta($objeto->id);
                if(empty($producto_tienda->objetos)){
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

                    $modelo_tienda->dueño_tienda($id_usuario);
                    $modelo_empleados->empleado_tienda($id_usuario);

                    if(!empty($modelo_tienda->objetos)){
                        //var_dump("DUEÑO");
                        $bandera_dueño_empleado = 'dueño';
                        $id_tienda = $modelo_tienda->objetos[0]->id;
                    }else{
                        //var_dump("EMPLEADO");
                        $bandera_dueño_empleado = 'empleado';
                        $id_tienda = $modelo_empleados->objetos[0]->id_tienda;
                    }

                    $json[]=array(
                        'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                        'producto'=>$objeto->nombre_producto,
                        'nombre_corto'=>$objeto->nombre_corto,
                        'sku'=>$objeto->sku,
                        'imagen'=>$objeto->imagen_principal,
                        'marca'=>$objeto->marca,
                        'logo'=>$objeto->logo,
                        'fecha_creacion'=>$fecha_creacion,
                        'hora_creacion'=>$hora_creacion,
                        'bandera_fecha_creacion'=>$bandera_fecha_creacion,
                        'dueño_empleado'=>$bandera_dueño_empleado,
                        'fecha_edicion'=>$fecha_edicion,
                        'hora_edicion'=>$hora_edicion,
                        'bandera_fecha_edicion'=>$bandera_fecha_edicion
                    );
                }
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }
    }

    if($_POST['funcion']=='actualizar_estado_venta'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_producto = openssl_decrypt($formateado,CODE,KEY);
        $nombre_producto = $_POST['nombre'];
        $imagen = $_POST['img'];

        if(is_numeric($id_producto)){
            //var_dump($id_producto);
            $producto_tienda->actualizar_estado_venta($id_producto);
            $descripcion = 'Reactivaste un producto';
            $historial->crear_historial($descripcion,3,4,$id_usuario);

            $modelo_usuario->buscar_administrador();
            $modelo_mensaje->crear_mensaje($id_usuario);
            $modelo_mensaje->ultimo_mensaje();
            $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
            $nombre_usuario = $_SESSION['nombre'];

            foreach($modelo_usuario->objetos as $objeto){
                $asunto = 'Un producto ha sido reactivado.';
                $contenido2 = "Hola $objeto->nombres $objeto->apellidos, el vendedor $nombre_usuario reactivó un producto para la venta.";
                $envio_mensaje = '
                    <div class="card card-widget widget-user">
                        <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                            <h3 class="widget-user-username">'.$nombre_producto.'</h3>
                            <h5 class="widget-user-desc"></h5>
                        </div>
                        <div class="widget-user-image">
                            <img class="img-circle elevation-2" src="../../Recursos/Img/Productos/'.$imagen.'" alt="Imagen Producto">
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
                                        <h5 class="description-header">Mensaje:</h5>
                                        <span class="">
                                            El producto se ha añadido a su catálogo, por lo que ya se encuentra disponible para la venta.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    ';
                    $modelo_destino->enviar_mensaje($asunto,$envio_mensaje,$objeto->id,$id_mensaje);
                }

            $mensaje = 'reactivado';
            $json = array(
                'mensaje'=>$mensaje
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='eliminar_inventario'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_producto = openssl_decrypt($formateado,CODE,KEY);
        $nombre_producto = $_POST['nombre'];
        $imagen = $_POST['img'];

        if(is_numeric($id_producto)){
            $producto_tienda->eliminar_inventario($id_producto);
            $descripcion = 'Quitaste un producto de tu inventario';
            $historial->crear_historial($descripcion,3,4,$id_usuario);

            $modelo_usuario->buscar_administrador();
            $modelo_mensaje->crear_mensaje($id_usuario);
            $modelo_mensaje->ultimo_mensaje();
            $id_mensaje = $modelo_mensaje->objetos[0]->ultimo_mensaje;
            $nombre_usuario = $_SESSION['nombre'];

            foreach($modelo_usuario->objetos as $objeto){
                $asunto = 'Un producto ha salido de circulación.';
                $contenido2 = "Hola $objeto->nombres $objeto->apellidos, el vendedor $nombre_usuario retiró un producto del catálogo.";
                $envio_mensaje = '
                    <div class="card card-widget widget-user">
                        <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                            <h3 class="widget-user-username">'.$nombre_producto.'</h3>
                            <h5 class="widget-user-desc"></h5>
                        </div>
                        <div class="widget-user-image">
                            <img class="img-circle elevation-2" src="../../Recursos/Img/Productos/'.$imagen.'" alt="Imagen Producto">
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
                                        <h5 class="description-header">Mensaje:</h5>
                                        <span class="">
                                            El producto se ha removido de su catálogo, por lo que ya no se encuentra disponible para la venta.
                                            Puede reactivarlo cuando desee.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    ';
                    $modelo_destino->enviar_mensaje($asunto,$envio_mensaje,$objeto->id,$id_mensaje);
                }

            $mensaje = 'eliminado';
            $json = array(
                'mensaje'=>$mensaje
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }else{
            echo 'error';
        }
    }

    if($_POST['funcion']=='mostrar_tallas'){
        $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
        $modelo_tallas->mostrar_tallas($id_producto_tienda);
        //var_dump($id_producto_tienda);

        $tipo_usuario = 0; 
        if(!empty($_SESSION['tipo_usuario'])){
            $tipo_usuario = $_SESSION['tipo_usuario'];
        }

        $json = array();
        foreach($modelo_tallas->objetos as $objeto){
            if($objeto->disponibles <= 0){
                $modelo_tallas->actulizar_estado_talla($objeto->id);
            }

            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'talla'=>$objeto->talla,
                'disponible'=>$objeto->disponibles,
                'tipo_usuario'=>$tipo_usuario
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='selecciona_cantidad'){
        $formateado = str_replace(" ","+",$_POST['id_talla']);
        $id_talla = openssl_decrypt($formateado,CODE,KEY);
        $modelo_tallas->selecciona_cantidad($id_talla);
        //var_dump($id_producto_tienda);

        $json = array();
        foreach($modelo_tallas->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'talla'=>$objeto->talla,
                'disponible'=>$objeto->disponibles,
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='editar_venta'){
        $id_usuario = $_SESSION['id'];
        $mensaje = '';

        $formateado = str_replace(" ","+",$_POST['id_venta_editar']);
        $id_producto = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_producto)){
            $precio = $_POST['venta_precio'];
            $descuento = $_POST['venta_descuento'];
            $garantia = $_POST['venta_garantia'];


            $formateado = str_replace(" ","+",$_POST['venta_categoria']);
            $id_categoria = openssl_decrypt($formateado,CODE,KEY);
    
            $formateado = str_replace(" ","+",$_POST['venta_subcategoria']);
            $id_subcategoria = openssl_decrypt($formateado,CODE,KEY);
            //var_dump($id_subcategoria);
    
            $formateado = str_replace(" ","+",$_POST['producto_subcategoria']);
            $id_producto_subcategoria = openssl_decrypt($formateado,CODE,KEY);

            $subcategoria = '';
            if($id_subcategoria=='1'){
                $subcategoria = 'Hombre';
            }else if($id_subcategoria=='2'){
                $subcategoria = 'Mujer';
            }else if($id_subcategoria=='3'){
                $subcategoria = 'Niños';
            }

            

            $modelo_empleados->empleado_tienda($id_usuario);
            $producto_tienda->verificar_producto_venta($id_producto,$modelo_empleados->objetos[0]->id_tienda);
            
            if(!empty($producto_tienda->objetos)){
                //var_dump($modelo_subcategorias->objetos[0]->id_categoria);
                //var_dump((int)$id_categoria);
                if($precio!=$producto_tienda->objetos[0]->precio
                    || $descuento!=$producto_tienda->objetos[0]->descuento
                    || $garantia!=$producto_tienda->objetos[0]->garantia
                    || $subcategoria!=$modelo_subcategorias->objetos[0]->subcategoria
                    || (int)$id_categoria!=$modelo_subcategorias->objetos[0]->id_categoria){
                        
                        $producto_tienda->editar_venta($id_producto,$precio,$descuento,$garantia);
                        $modelo_producto_subcategoria->editar_producto_subcategoria($id_producto,$id_subcategoria,$id_categoria);
                        $mensaje = 'success';

                }else{
                    $mensaje = 'danger';
                }
            }else{
                $mensaje = 'error_producto';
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

    if($_POST['funcion']=='buscar_productos'){
        //$id_usuario = $_SESSION['id'];
        $buscar = $_POST['buscar'];
        //$producto->busqueda($buscar);
        

        $producto_tienda->busqueda($buscar);
        //var_dump($producto_tienda);
        //var_dump($producto_tienda->objetos);
        $json = array();
        foreach($producto_tienda->objetos as $objeto){
            $comentarios->promedio_calificaciones($objeto->id);
            $modelo_producto_subcategoria->mostrar_clasificacion($objeto->id);

            foreach($modelo_producto_subcategoria->objetos as $objetoC){
                $subcategoria = $objetoC->subcategoria;
                $categoria = $objetoC->categoria;
                //var_dump($subcategoria);
            }

            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'producto'=>$objeto->producto,
                'imagen'=>$objeto->imagen,
                'marca'=>$objeto->marca,
                'logo'=>$objeto->logo,
                'calificacion'=>number_format($comentarios->objetos[0]->promedio),
                'envio'=>$objeto->envio,
                'precio'=>$objeto->precio,
                'garantia'=>$objeto->garantia,
                'stock'=>$objeto->stock,
                'fecha_creacion'=>$objeto->fecha_creacion,
                'fecha_edicion'=>$objeto->fecha_edicion,
                'descuento'=>$objeto->descuento,
                'precio_descuento'=>$objeto->precio_descuento,
                'categoria'=>$categoria,
                'subcategoria'=>$subcategoria,
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='total_favoritos'){
        $favorito->total_favoritos();
        //var_dump($ventas);
        $json = array(
            'total_general'=>$favorito->objetos[0]->total_general,
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>