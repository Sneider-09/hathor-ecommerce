<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/subcategoria.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/categoria.php';

    $subcategoria = new Subcategoria();
    $historial = new Historial();
    session_start();

    if($_POST['funcion']=='selecciona_subcategoria'){
        $subcategoria->selecciona_subcategoria();
        foreach($subcategoria->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'subcategoria'=>$objeto->subcategoria
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>