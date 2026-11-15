<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/categoria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';

    $categoria = new Categoria();
    $historial = new Historial();
    session_start();

    if($_POST['funcion']=='selecciona_categoria'){
        $categoria->selecciona_categoria();
        foreach($categoria->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'categoria'=>$objeto->categoria
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>