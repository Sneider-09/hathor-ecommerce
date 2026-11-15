<?php

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/municipio.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/encriptar.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';

    $municipio = new Municipio();
    session_start();

    if($_POST['funcion']=='selecciona_municipio'){
        $formateado = str_replace(" ","+",$_POST['id_departamento']);
        $id_departamento = openssl_decrypt($formateado,CODE,KEY);
        //echo $_POST['id_departamento'];
        $json = array();

        if($_POST['id_departamento']!=''){
            if(is_numeric($id_departamento)){
                $municipio->selecciona_municipio($id_departamento);
                foreach($municipio->objetos as $objeto){
                    $json[]=array(
                        'id'=>openssl_encrypt($objeto->id,CODE,KEY),
                        'municipio'=>$objeto->municipio
                    );
                }
                $jsonstring = json_encode($json);
                echo $jsonstring;
            }else{
                echo 'error';
            }
        }else{
            $jsonstring = json_encode($json);
            echo $jsonstring;
        }
    }
?>