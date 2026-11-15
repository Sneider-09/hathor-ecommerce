<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Caracteristica{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }
        
        function mostrar_caracteristicas($id_producto){
            $sql = "SELECT c.id,
                            titulo,
                            descripcion
                    FROM caracteristica c
                    WHERE c.id_producto_tienda=:id_producto
                    AND c.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto'=>$id_producto));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function agregar_caracteristica($id_producto_tienda,$titulo,$descripcion){
            $sql = "INSERT INTO caracteristica(titulo,descripcion,id_producto_tienda)
                    VALUES(:titulo,:descripcion,:id_producto_tienda)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':titulo'=>$titulo,
                ':descripcion'=>$descripcion,
                ':id_producto_tienda'=>$id_producto_tienda,
            );
            $query->execute($variables);
        }

        function eliminar_caracteristica($id_caracteristica){
            $sql = "DELETE FROM caracteristica
                    WHERE id=:id_caracteristica";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_caracteristica'=>$id_caracteristica,));
        }

        function verificar_caracterista($id_caracteristica){
            $sql = "SELECT *
                    FROM caracteristica
                    WHERE caracteristica.id=:id_caracteristica";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_caracteristica'=>$id_caracteristica,
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function editar_caracteristica($id_caracteristica,$titulo,$descripcion){
            $sql = "UPDATE caracteristica 
                    SET titulo=:titulo,
                        descripcion=:descripcion
                    WHERE id=:id_caracteristica";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':titulo'=>$titulo,
                ':descripcion'=>$descripcion,
                ':id_caracteristica'=>$id_caracteristica
            );
            $query->execute($variables);
        }
    }
?>