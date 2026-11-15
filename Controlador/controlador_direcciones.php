<?php

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/direcciones.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    $direcciones = new Direcciones();
    $historial = new Historial();
    session_start();

    if($_POST['funcion']=='guardar_direccion'){
        $id_usuario = $_SESSION['id'];
        $formateado = str_replace(" ","+",$_POST['id_municipio']);
        $id_municipio = openssl_decrypt($formateado,CODE,KEY);
        $direccion = $_POST['direccion'];
        $referencia = $_POST['referencia'];
        $mensaje = '';

        if(is_numeric($id_municipio)){
            $direcciones->guardar_direccion($id_usuario,$id_municipio,$direccion,$referencia);

            $descripcion = 'Se creó la dirección '.$direccion;
            $historial->crear_historial($descripcion,2,3,$id_usuario);
    
            $mensaje = 'guardada';
        }else{
            $mensaje = 'error';
        }
        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='mostrar_direcciones'){
        $id_usuario = $_SESSION['id'];
        $direcciones->mostrar_direcciones($id_usuario);
        //var_dump($direcciones);
        $json=array();
        foreach ($direcciones->objetos as $objeto) {
            $json[] = array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'direccion'=>$objeto->direccion,
                'referencia'=>$objeto->referencia,
                'municipio'=>$objeto->municipio,
                'departamento'=>$objeto->departamento
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }

    if($_POST['funcion']=='eliminar_direccion'){
        $formateado = str_replace(" ","+",$_POST['id']);
        $id_direccion = openssl_decrypt($formateado,CODE,KEY);
        $mensaje = '';
        if(is_numeric($id_direccion)){

            $direcciones->direcciones($id_direccion);
            //var_dump($direcciones);
            $direccion_eliminada = $direcciones->objetos[0]->direccion.', Municipio: '.$direcciones->objetos[0]->municipio.', Departamento: '.$direcciones->objetos[0]->departamento;

            $direcciones->eliminar_direccion($id_direccion);

            $descripcion = 'Se eliminó la dirección: '.$direccion_eliminada;
            $historial->crear_historial($descripcion,3,3,$_SESSION['id']);

            $mensaje = 'eliminada';
        }else{
            $mensaje = 'error';
        }
        $json = array(
            'mensaje'=>$mensaje
        );
        $jsonstring = json_encode($json);
        echo $jsonstring;

    }
?>