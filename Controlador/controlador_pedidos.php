<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/pedidos.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/carrito.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/direcciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/usuario.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/mensaje.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/destino.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/empleados.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/guias.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/ventas.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    require '../vendor/autoload.php';

    $producto_tienda = new ProductoTienda();
    $modelo_pedidos = new Pedidos();
    $modelo_carrito = new Carrito();
    $modelo_direcciones = new Direcciones();
    $modelo_usuario = new Usuario();
    $modelo_empleados = new Empleados();
    $modelo_tienda = new Tienda();
    $modelo_mensaje = new Mensaje();
    $modelo_destino = new Destino();
    $modelo_guias = new Guias();
    $modelo_ventas = new Ventas();
    $modelo_producto_tienda = new ProductoTienda();
    $historial = new Historial();

    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');

    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\SMTP;
    use PHPMailer\PHPMailer\Exception;
    $mail = new PHPMailer();

    if($_POST['funcion']=='mostrar_pedidos'){
        $bandera_fecha_pedido = '';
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

        $modelo_pedidos->mostrar_pedidos($id_tienda);
        //var_dump($modelo_pedidos->objetos);
            $json = array();
            foreach($modelo_pedidos->objetos as $objeto){

                $fecha_hora_pedido = date_create($objeto->fecha_pedido);
                $hora_pedido = $fecha_hora_pedido->format('H:i:s');
                $fecha_pedido = date_format($fecha_hora_pedido,'d-m-Y');
    
                if($fecha_actual == $fecha_pedido){
                    //La fecha es de hoy
                    $bandera_fecha_pedido = '1';
                }else{
                    $bandera_fecha_pedido = '0';
                }

                $json[]=array(
                    'id'=>openssl_encrypt($objeto->id_pedido,CODE,KEY),
                    'id_carrito'=>openssl_encrypt($objeto->id_carrito,CODE,KEY),
                    'comprobante'=>$objeto->comprobante,
                    'numero_pedido'=>$objeto->numero_pedido,
                    'fecha_pedido'=>$fecha_pedido,
                    'hora_pedido'=>$hora_pedido,
                    'estado_pedido'=>$objeto->estado_pedido,
                    'valor'=>$objeto->valor,
                    'bandera_fecha_pedido'=>$bandera_fecha_pedido,
                    'talla'=>$objeto->talla,
                    'cantidad'=>$objeto->cantidad,
                    'id_producto_tienda'=>openssl_encrypt($objeto->id_producto_tienda,CODE,KEY),
                    'id_producto'=>openssl_encrypt($objeto->id_producto,CODE,KEY),
                    'producto'=>$objeto->producto,
                    'imagen'=>$objeto->imagen,
                    'marca'=>$objeto->marca,
                    'logo'=>$objeto->logo,
                    'id_cliente'=>openssl_encrypt($objeto->id_cliente,CODE,KEY),
                    'nombre_cliente'=>$objeto->nombres.' '.$objeto->apellidos,
                    'telefono'=>$objeto->telefono,
                    'identificacion'=>$objeto->identificacion
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;

    }

    if($_POST['funcion']=='mostrar_pedidos_entregados'){
        $bandera_fecha_pedido = '';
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

        $modelo_pedidos->mostrar_pedidos_entregados($id_tienda);
        //var_dump($modelo_pedidos->objetos);
            $json = array();
            foreach($modelo_pedidos->objetos as $objeto){

                $fecha_hora_pedido = date_create($objeto->fecha_pedido);
                $hora_pedido = $fecha_hora_pedido->format('H:i:s');
                $fecha_pedido = date_format($fecha_hora_pedido,'d-m-Y');
    
                if($fecha_actual == $fecha_pedido){
                    //La fecha es de hoy
                    $bandera_fecha_pedido = '1';
                }else{
                    $bandera_fecha_pedido = '0';
                }

                $json[]=array(
                    'id'=>openssl_encrypt($objeto->id_pedido,CODE,KEY),
                    'id_carrito'=>openssl_encrypt($objeto->id_carrito,CODE,KEY),
                    'comprobante'=>$objeto->comprobante,
                    'numero_pedido'=>$objeto->numero_pedido,
                    'fecha_pedido'=>$fecha_pedido,
                    'hora_pedido'=>$hora_pedido,
                    'estado_pedido'=>$objeto->estado_pedido,
                    'valor'=>$objeto->valor,
                    'bandera_fecha_pedido'=>$bandera_fecha_pedido,
                    'talla'=>$objeto->talla,
                    'cantidad'=>$objeto->cantidad,
                    'id_producto_tienda'=>openssl_encrypt($objeto->id_producto_tienda,CODE,KEY),
                    'id_producto'=>openssl_encrypt($objeto->id_producto,CODE,KEY),
                    'producto'=>$objeto->producto,
                    'imagen'=>$objeto->imagen,
                    'marca'=>$objeto->marca,
                    'logo'=>$objeto->logo,
                    'id_cliente'=>openssl_encrypt($objeto->id_cliente,CODE,KEY),
                    'nombre_cliente'=>$objeto->nombres.' '.$objeto->apellidos,
                    'telefono'=>$objeto->telefono,
                    'identificacion'=>$objeto->identificacion
                );
            }
            $jsonstring = json_encode($json);
            echo $jsonstring;

    }

    if($_POST['funcion']=='marcar_entregado'){
        if(!empty($_SESSION['id'])){

            $id_usuario_encriptado = $_POST['id_cliente'];        
            $formateado = str_replace(" ","+",$id_usuario_encriptado);
            $id_usuario = openssl_decrypt($formateado,CODE,KEY);

            $id_pedido_encriptado = $_POST['id_pedido'];        
            $formateado = str_replace(" ","+",$id_pedido_encriptado);
            $id_pedido = openssl_decrypt($formateado,CODE,KEY);

            $id_carrito_encriptado = $_POST['id_carrito'];        
            $formateado = str_replace(" ","+",$id_carrito_encriptado);
            $id_carrito = openssl_decrypt($formateado,CODE,KEY);

            $id_producto_tienda_encriptado = $_POST['id_producto_tienda'];        
            $formateado = str_replace(" ","+",$id_producto_tienda_encriptado);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

            $numero_pedido = $_POST['numero_pedido'];   

            $estado = 'E';
            $mensaje = '';
            //var_dump($numero_pedido);

            if(is_numeric($id_carrito)){
                $modelo_pedidos->id_numero_pedido($numero_pedido,$estado);
                //var_dump($modelo_pedidos->objetos);
                foreach($modelo_pedidos->objetos as $objeto){
                    $id_carrito = $objeto->id_carrito;
                    $cantidad = $objeto->cantidad;
                    $precio = $objeto->valor;
                    //var_dump($precio);
                    $modelo_carrito->actualizar_estado_carrito($id_carrito,$estado);
                   $modelo_ventas->guardar_venta($id_usuario,$id_producto_tienda,$cantidad,$precio);
                }
                
                $modelo_pedidos->actualizar_estado_pedido($numero_pedido,$estado);
                
                $mensaje = 'pedido_entregado';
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
?>