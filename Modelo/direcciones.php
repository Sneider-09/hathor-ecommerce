<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Direcciones{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function guardar_direccion($id_usuario,$id_municipio,$direccion,$referencia){
            $sql = "INSERT INTO direcciones(direccion,referencia,id_municipio,id_usuario)
                    VALUES(:direccion,:referencia,:id_municipio,:id_usuario)";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':direccion'=>$direccion,
                                    ':referencia'=>$referencia,
                                    ':id_municipio'=>$id_municipio,
                                    ':id_usuario'=>$id_usuario
                            ));
        }

        function mostrar_direcciones($id_usuario){
            $sql = "SELECT direcciones.id as id,direccion,referencia,municipio,departamento FROM direcciones
                    JOIN municipios ON municipios.id=direcciones.id_municipio
                    JOIN departamentos ON departamentos.id=municipios.id_departamento   
                    WHERE id_usuario=:id AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function eliminar_direccion($id_direccion){
            $sql = "UPDATE direcciones
                    SET estado='I'
                    WHERE id=:id_direccion";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_direccion'=>$id_direccion));
        }

        function direcciones($id_direccion){
            $sql = "SELECT direcciones.id as id,direccion,referencia,municipio,departamento FROM direcciones
                    JOIN municipios ON municipios.id=direcciones.id_municipio
                    JOIN departamentos ON departamentos.id=municipios.id_departamento   
                    WHERE direcciones.id=:id AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id_direccion));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>