<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Municipio{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function selecciona_municipio($id_departamento){
            $sql = "SELECT * FROM municipios
                    WHERE id_departamento=:id";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id_departamento));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>