<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Imagenes{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }
        
        function mostrar_imagenes($id_producto_tienda){
            $sql = "SELECT * 
                    FROM imagenes
                    WHERE imagenes.id_producto_tienda=:id_producto_tienda
                    AND imagenes.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function agregar_imagen($id_producto_tienda,$nombre_imagen){
            $sql = "INSERT INTO imagenes(nombre_imagen,id_producto_tienda)
                    VALUES(:nombre_imagen,:id_producto_tienda)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':nombre_imagen'=>$nombre_imagen,
                ':id_producto_tienda'=>$id_producto_tienda,
            );
            $query->execute($variables);
        }

        function eliminar_imagen($id_imagen){
            $sql = "DELETE FROM imagenes
                    WHERE id=:id_imagen";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_imagen'=>$id_imagen,));
        }
    }
?>