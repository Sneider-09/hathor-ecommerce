<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Marca{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function selecciona_marca(){
            $sql = "SELECT * FROM marca WHERE estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_todas_marcas(){
            $sql = "SELECT * FROM marca
                    WHERE estado='A'
                    ORDER BY fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function guardar_marca($nombre_marca,$desc,$nombre_logo){
            $sql = "INSERT INTO marca(marca,descripcion,logo)
                    VALUES(:marca,:descripcion,:logo)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':marca'=>$nombre_marca,
                ':descripcion'=>$desc,
                ':logo'=>$nombre_logo
            );
            $query->execute($variables);
        }

        function informacion_marca($id_marca){
            $sql = "SELECT * FROM marca
                    WHERE marca.id=:id_marca
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_marca'=>$id_marca));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function editar_marca($id_marca,$editar_marca,$editar_desc,$nombre_logo){
            if($nombre_logo!='.'){
                $sql = "UPDATE marca 
                        SET marca=:marca,descripcion=:descripcion, logo=:logo
                        WHERE id=:id_marca";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                    ':id_marca'=>$id_marca,
                    ':marca'=>$editar_marca,
                    ':descripcion'=>$editar_desc,
                    ':logo'=>$nombre_logo
                );
                $query->execute($variables);
            }else{
                $sql = "UPDATE marca 
                        SET marca=:marca,descripcion=:descripcion
                        WHERE id=:id_marca";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                    ':id_marca'=>$id_marca,
                    ':marca'=>$editar_marca,
                    ':descripcion'=>$editar_desc
                );
                $query->execute($variables);
            }
        }

        function elimar_marca($id_marca){
            $sql = "UPDATE marca 
                    SET estado=:estado
                    WHERE id=:id_marca";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_marca'=>$id_marca,
                ':estado'=>'I'
            ));
        }

        function buscar_marca($nombre){
            $sql = "SELECT * FROM marca
                    WHERE marca.marca=:nombre
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':nombre'=>$nombre));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>