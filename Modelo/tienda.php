<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Tienda{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }
        
        function numero_comentarios($id_tienda){
            $sql = "SELECT COUNT(*) as numero_comentarios,
                        AVG(calificacion) as calificacion_tienda 
                    FROM tienda t
                    JOIN producto_tienda pt ON t.id=pt.id_tienda
                    JOIN comentarios c ON pt.id=c.id_producto_tienda
                    AND t.id=:id_tienda";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_tienda'=>$id_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function informacion_tienda($id_tienda){
            $sql = "SELECT * FROM tienda
                    WHERE id=:id_tienda";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_tienda'=>$id_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function dueño_tienda($id_usuario){
            //echo 'verificado';
            $sql = "SELECT id FROM tienda
                    WHERE id_usuario=:id_usuario";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>