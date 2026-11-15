<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/producto_tienda.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/caracteristica.php';

    $producto_tienda = new ProductoTienda();
    $historial = new Historial();
    $modelo_caracteristica = new Caracteristica();

    session_start();

    if($_POST['funcion']=='mostrar_caracteristicas'){
        $formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
        $modelo_caracteristica->mostrar_caracteristicas($id_producto_tienda);
        //var_dump($id_producto_tienda);

        $json = array();
        foreach($modelo_caracteristica->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'titulo'=>$objeto->titulo,
                'descripcion'=>$objeto->descripcion
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_caracteristicas_producto'){
        $formateado = str_replace(" ","+",$_SESSION['confirmar-producto']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);
        $modelo_caracteristica->mostrar_caracteristicas($id_producto_tienda);
        //var_dump($id_producto_tienda);

        $json = array();
        foreach($modelo_caracteristica->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'titulo'=>$objeto->titulo,
                'descripcion'=>$objeto->descripcion
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='agregar_caracteristica'){
        $formateado = str_replace(" ","+",$_SESSION['id_producto_tienda']);
        $id_producto_tienda = openssl_decrypt($formateado,CODE,KEY);

        $titulo = $_POST['titulo'];
        $descripcion = $_POST['descripcion'];
        $modelo_caracteristica->agregar_caracteristica($id_producto_tienda,$titulo,$descripcion);

        $json = array(
            'mensaje'=>'agregada',
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='eliminar_caracteristica'){

        $formateado = str_replace(" ","+",$_POST['id']);
        $id_caracteristica = openssl_decrypt($formateado,CODE,KEY);

        $modelo_caracteristica->eliminar_caracteristica($id_caracteristica);

        $json = array(
            'mensaje'=>'eliminado',
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='editar_caracteristica'){
        $id_usuario = $_SESSION['id'];
        $mensaje = '';

        $formateado = str_replace(" ","+",$_POST['id_caracteristica_editar']);
        $id_caracteristica = openssl_decrypt($formateado,CODE,KEY);

        if(is_numeric($id_caracteristica)){
            $titulo = $_POST['editar_titulo'];
            $descripcion = $_POST['editar_descripcion'];
    
            $modelo_caracteristica->verificar_caracterista($id_caracteristica);
            
            if(!empty($modelo_caracteristica->objetos)){
                //var_dump($modelo_subcategorias->objetos[0]->id_categoria);
                //var_dump((int)$id_categoria);
                if($titulo!=$modelo_caracteristica->objetos[0]->titulo || $descripcion!=$modelo_caracteristica->objetos[0]->descripcion){
                        
                        $modelo_caracteristica->editar_caracteristica($id_caracteristica,$titulo,$descripcion);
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
?>