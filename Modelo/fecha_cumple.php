<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class FechaCumple{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function guardar_fecha($id_usuario,$fecha){
            $sql = "INSERT INTO fechas_cumple(id_usuario,fecha)
                    VALUES(:id_usuario,:fecha)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_usuario'=>$id_usuario,
                ':fecha'=>$fecha
            );
            $query->execute($variables);
        }

        function mostrar_fechas_cumple($id_usuario){
            $sql = "SELECT *
                    FROM fechas_cumple
                    WHERE id_usuario=:id_usuario
                    AND estado ='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function elimar_fecha($id_fecha){
            $sql = "DELETE FROM fechas_cumple
                    WHERE id=:id_fecha";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_fecha'=>$id_fecha,));
        }
    }
?>