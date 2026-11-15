<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Comentarios{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function promedio_calificaciones($id_producto_tienda){
            $sql = "SELECT AVG(calificacion) as promedio
                    FROM comentarios c
                    WHERE c.id_producto_tienda=:id_producto_tienda
                    AND c.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function numero_comentarios($id_producto_tienda){
            $sql = "SELECT COUNT(id) as numero_comentarios
                    FROM comentarios
                    WHERE id_producto_tienda=:id_producto_tienda
                    AND estado='A'
                    AND comentario IS NOT NULL
                    AND comentario <> ''";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_comentarios($id_producto_tienda){
            $sql = "SELECT c.id as id, 
                            calificacion,
                            comentario,
                            fecha_creacion,
                            nombre_usuario,
                            u.avatar as avatar
                    FROM comentarios c
                    JOIN usuario u ON u.id=c.id_usuario
                    WHERE c.id_producto_tienda=:id_producto_tienda
                    AND c.estado='A'
                    ORDER BY c.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function productos_calificados_comentados($id_producto_tienda){
            $sql = "SELECT (
                        SELECT COUNT(id)
                        FROM comentarios
                        WHERE id_producto_tienda=:id_producto_tienda
                        AND estado='A'
                        AND comentario IS NOT NULL
                        AND comentario <> ''
                    ) as numero_comentarios,
                    AVG(calificacion) as promedio
            FROM comentarios
            WHERE id_producto_tienda=:id_producto_tienda
            AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda' => $id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function guardar_comentario($valor_comentario,$calificacion,$id_producto_tienda,$id_usuario){
            if($calificacion==0){
                $sql = "INSERT INTO comentarios(comentario,id_producto_tienda,id_usuario)
                        VALUES(:valor_comentario,:id_producto_tienda,:id_usuario)";
                $query = $this->acceso->prepare($sql);
                $query->execute(array(
                        ':valor_comentario'=>$valor_comentario,
                        ':id_producto_tienda'=>$id_producto_tienda,
                        ':id_usuario'=>$id_usuario
                ));
            }else{
                $sql = "INSERT INTO comentarios(calificacion,comentario,id_producto_tienda,id_usuario)
                VALUES(:calificacion,:valor_comentario,:id_producto_tienda,:id_usuario)";
                $query = $this->acceso->prepare($sql);
                $query->execute(array(':calificacion'=>$calificacion,
                        ':valor_comentario'=>$valor_comentario,
                        ':id_producto_tienda'=>$id_producto_tienda,
                        ':id_usuario'=>$id_usuario
                ));
            }
        }
    }
?>