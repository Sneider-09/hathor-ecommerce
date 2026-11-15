<?php

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/departamento.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    $departamento = new Departamento();
    session_start();

    if($_POST['funcion']=='selecciona_departamento'){
        $departamento->selecciona_departamento();
        foreach($departamento->objetos as $objeto){
            $json[]=array(
                'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                'departamento'=>$objeto->departamento
            );
        }
        $jsonstring = json_encode($json);
        echo $jsonstring;
    }
?>