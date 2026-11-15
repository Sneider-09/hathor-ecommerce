<?php

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/historial.php';
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Recursos/Configuracion/zona_horaria.php';
    $historial = new Historial();
    session_start();

    if($_POST['funcion']=='mostrar_historial'){
        date_default_timezone_set('America/Bogota');
        $fecha_actual = date('d-m-Y');
        $id_usuario = $_SESSION['id'];
        $historial->mostrar_historial($id_usuario);
        //var_dump($historial);

        $bandera_fecha = '';
        $bandera ='';
        $contador = 0;
        $fechas = array();
        foreach($historial->objetos as $objeto){
            $fecha_hora = date_create($objeto->fecha);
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
                    'id'=>$objeto->id,
                    'descripcion'=>$objeto->descripcion,
                    'fecha'=>$fecha,
                    'hora'=>$hora,
                    'bandera_fecha'=>$bandera_fecha,
                    'tipo_historial'=>$objeto->historial,
                    'th_icono'=>$objeto->th_icono,
                    'modulo'=>$objeto->modulo,
                    'm_icono'=>$objeto->m_icono
                );
            }else{
                if($contador==4){
                    break;
                }else{
                    $fechas[$contador-1][] = array(
                        'id'=>$objeto->id,
                        'descripcion'=>$objeto->descripcion,
                        'fecha'=>$fecha,
                        'hora'=>$hora,
                        'bandera_fecha'=>$bandera_fecha,
                        'tipo_historial'=>$objeto->historial,
                        'th_icono'=>$objeto->th_icono,
                        'modulo'=>$objeto->modulo,
                        'm_icono'=>$objeto->m_icono
                    );
                }
            }
        }
        $jsonstring = json_encode($fechas);
        echo $jsonstring;
    }

?>