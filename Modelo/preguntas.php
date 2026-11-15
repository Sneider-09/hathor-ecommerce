<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Preguntas{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function mostrar_preguntas($id_producto_tienda){
            $sql = "SELECT p.id as id,
                            contenido,
                            p.fecha_creacion as fecha_creacion,
                            p.respuesta as estado_respuesta,
                            u.id as id_usuario,
                            u.nombre_usuario as nombre_usuario,
                            u.avatar as avatar
                    FROM preguntas p
                    JOIN producto_tienda pt ON p.id_producto_tienda=pt.id
                    JOIN usuario u ON p.id_usuario=u.id
                    WHERE pt.id=:id_producto_tienda
                    AND p.estado='A'
                    ORDER BY p.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function guardar_pregunta($valor_pregunta,$id_producto_tienda,$id_usuario){
            $sql = "INSERT INTO preguntas(contenido,id_producto_tienda,id_usuario)
                    VALUES(:valor_pregunta,:id_producto_tienda,:id_usuario)";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':valor_pregunta'=>$valor_pregunta,
                                    ':id_producto_tienda'=>$id_producto_tienda,
                                    ':id_usuario'=>$id_usuario
                            ));
        }

        function usuario_pregunta($id_pregunta){
            $sql = "SELECT p.id_usuario as id 
                    FROM preguntas p
                    WHERE p.id=:id_pregunta
                    AND p.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_pregunta'=>$id_pregunta));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>