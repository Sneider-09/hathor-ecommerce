<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/favoritos.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';

    $producto_tienda = new ProductoTienda();
    $favorito = new Favoritos();
    $historial = new Historial();
    session_start();
    date_default_timezone_set('America/Bogota');
    $fecha_actual = date('d-m-Y');

    if($_POST['funcion']=='marcar_favorito'){
        $id_favorito_encriptado = $_POST['id_favorito'];
        $formateado = str_replace(" ","+",$id_favorito_encriptado);
        $id_favorito = openssl_decrypt($formateado,CODE,KEY);
        
        $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

        $estado_favorito = $_POST['estado_favorito'];
        $id_usuario = $_SESSION['id'];
        $mensaje = '';

        if($id_favorito_encriptado!=''){
            if(is_numeric($id_favorito)){
                if(is_numeric($id_producto_tienda)){
                    $producto_tienda->mostrar_productos($id_producto_tienda);
                    $titulo = $producto_tienda->objetos[0]->producto;
                    $url = 'Vista/descripcion_productos.php?producto='.$titulo.'&&id='.$formateado;

                    $favorito->favorito_usuario($id_usuario,$id_producto_tienda);
                    $estado_favorito = $favorito->objetos[0]->estado;

                    if($estado_favorito=='A'){
                        $favorito->remover_favorito($id_favorito);
                        $descripcion = $titulo.' | Se eliminó de favoritos.';
                        $historial->crear_historial($descripcion,3,6,$id_usuario);
                        $mensaje = 'remove';
                    }else{
                        $favorito->agregar_favorito($id_usuario,$id_producto_tienda,$id_favorito,$url);
                        $descripcion = $titulo.' | Se agregó a favoritos.';
                        $historial->crear_historial($descripcion,2,6,$id_usuario);
                        $mensaje = 'add';
                    }

                }else{
                    $mensaje = 'error';
                }
            }else{
                $mensaje = 'error';
            }
        }else{
            if(is_numeric($id_producto_tienda)){
                $favorito->favorito_usuario($id_usuario,$id_producto_tienda);
                $id_favorito = '';
                $estado_favorito = '';
                if(count($favorito->objetos)>0){
                    $id_favorito = $favorito->objetos[0]->id;
                    $estado_favorito = $favorito->objetos[0]->estado;
                }

                $producto_tienda->mostrar_productos($id_producto_tienda);
                $titulo = $producto_tienda->objetos[0]->producto;
                $url = 'Vista/descripcion_productos.php?producto='.$titulo.'&&id='.$formateado;

                if($estado_favorito=='A'){
                    $favorito->remover_favorito($id_favorito);
                    $descripcion = $titulo.' | Se eliminó de favoritos.';
                    $historial->crear_historial($descripcion,3,6,$id_usuario);
                    $mensaje = 'remove';
                }else{
                    $favorito->agregar_favorito($id_usuario,$id_producto_tienda,$id_favorito,$url);
                    $descripcion = $titulo.' | Se agregó a favoritos.';
                    $historial->crear_historial($descripcion,2,6,$id_usuario);
                    $mensaje = 'add';
                }

            }else{
                $mensaje = 'error';
            }
        }
        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;

        
    }

    if($_POST['funcion']=='mostrar_favoritos'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $favorito->mostrar_favoritos($id_usuario);
            //var_dump($favorito);

            $json = array();
            foreach ($favorito->objetos as $objeto){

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

    if($_POST['funcion']=='mostrar_todos_favoritos'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $favorito->mostrar_todos_favoritos($id_usuario);
            //var_dump($favorito);

            $json = array();
            foreach ($favorito->objetos as $objeto){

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

    if($_POST['funcion']=='eliminar_favorito'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];
            $id_favorito_encriptado = $_POST['id_favorito'];        
            $formateado = str_replace(" ","+",$id_favorito_encriptado);
            $id_favorito = openssl_decrypt($formateado,CODE,KEY);

            $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

            $mensaje = '';

            if(is_numeric($id_favorito)){
                $favorito->remover_favorito($id_favorito);

                $producto_tienda->mostrar_productos($id_producto_tienda);
                $titulo = $producto_tienda->objetos[0]->producto;

                $descripcion = $titulo.' | Se eliminó de favoritos.';
                $historial->crear_historial($descripcion,3,6,$id_usuario);
                
                $mensaje = 'favorito_eliminado';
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

    if($_POST['funcion']=='favorito'){
        if(!empty($_SESSION['id'])){
            $id_usuario = $_SESSION['id'];       
            $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
            $producto_tienda->mostrar_productos($id_producto_tienda);
            $producto = $producto_tienda->objetos[0]->producto;

            $favorito->favorito_usuario($id_usuario,$id_producto_tienda);
            $id_favorito = '';
            $estado_favorito = '';
            if(count($favorito->objetos)>0){
                $id_favorito = openssl_encrypt($favorito->objetos[0]->id,CODE,KEY);
                $estado_favorito = $favorito->objetos[0]->estado;
            }

            $json = array(
                'usuario_sesion'=>$id_usuario,
                'estado_favorito'=>$estado_favorito,
                'producto'=>$producto,
                'id_favorito'=>$id_favorito
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;

        }else{
            $id_usuario = '';
            $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
            $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
            $producto_tienda->mostrar_productos($id_producto_tienda);
            $producto = $producto_tienda->objetos[0]->producto;

            $json = array(
                'usuario_sesion'=>$id_usuario,
                'producto'=>$producto
            );
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }
    }
?>