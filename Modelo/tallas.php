<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Tallas{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }
        
        function mostrar_tallas($id_producto_tienda){
            $sql = "SELECT * 
                    FROM tallas
                    WHERE tallas.id_producto_tienda=:id_producto_tienda
                    AND tallas.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function cantidad_disponible($id_producto_tienda){
            $sql = "SELECT SUM(tallas.disponibles) as disponibles
                    FROM tallas
                    WHERE tallas.id_producto_tienda=:id_producto_tienda
                    AND tallas.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function agregar_talla($id_producto_tienda,$talla,$pares_disponibles){
            $sql = "INSERT INTO tallas(talla,disponibles,id_producto_tienda)
                    VALUES(:talla,:disponibles,:id_producto_tienda)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':talla'=>$talla,
                ':disponibles'=>$pares_disponibles,
                ':id_producto_tienda'=>$id_producto_tienda,
            );
            $query->execute($variables);
        }

        function eliminar_talla($id_talla){
            $sql = "DELETE FROM tallas
                    WHERE id=:id_talla";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_talla'=>$id_talla,));
        }

        function buscar_talla($id_talla){
            $sql = "SELECT * FROM tallas 
                    WHERE id=:id_talla
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_talla'=>$id_talla,
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function selecciona_cantidad($id_talla){
            $sql = "SELECT * 
                    FROM tallas
                    WHERE tallas.id=:id_talla
                    AND tallas.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_talla'=>$id_talla));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function restar_stock($id_producto_tienda,$restar,$talla){
            $sql = "UPDATE tallas 
                    SET disponibles=disponibles - :restar
                    WHERE id_producto_tienda=:id_producto_tienda AND talla=:talla";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':restar'=>$restar,
                ':talla'=>$talla,
                ':id_producto_tienda'=>$id_producto_tienda
            );
            $query->execute($variables);
        }

        function actulizar_estado_talla($id_talla){
            $sql = "UPDATE tallas 
                    SET estado=:estado
                    WHERE id=:id_talla";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_talla'=>$id_talla,
                ':estado'=>'I'
            );
            $query->execute($variables);
        }
    }
?>