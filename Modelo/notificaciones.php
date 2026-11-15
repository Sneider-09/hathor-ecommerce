<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Notificaciones{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function guardar_notificacion($titulo,$asunto,$contenido,$imagen,$url,$id_vendedor){
            $sql = "INSERT INTO notificaciones(titulo,asunto,contenido,imagen,url_1,id_usuario)
                    VALUES(:titulo,:asunto,:contenido,:imagen,:url_1,:id_usuario)";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':titulo'=>$titulo,
                                    ':asunto'=>$asunto,
                                    ':contenido'=>$contenido,
                                    ':imagen'=>$imagen,
                                    ':url_1'=>$url,
                                    ':id_usuario'=>$id_vendedor
                            ));
        }

        function mostrar_notificaciones($id_usuario){
            $sql = "SELECT * 
                    FROM notificaciones n
                    WHERE n.id_usuario=:id_usuario
                    AND n.estado='A'
                    AND n.estado_abierto='C'
                    ORDER BY n.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function abrir_cerrar($id_noti){
            $sql = "UPDATE notificaciones
                    SET estado_abierto='A'
                    WHERE id=:id_noti";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_noti'=>$id_noti));
        }

        function mostrar_todas_notificaciones($id_usuario){
            $sql = "SELECT * 
                    FROM notificaciones n
                    WHERE n.id_usuario=:id_usuario
                    AND n.estado='A'
                    ORDER BY n.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function eliminar_notificacion($id_notificacion){
            $sql = "UPDATE notificaciones
                    SET estado=:estado
                    WHERE id=:id_notificacion";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_notificacion'=>$id_notificacion,
                                    ':estado'=>'I',
                            ));
        }

        function cambiar_imagen_notificacion($nombre_producto,$imagen){
            $sql = "UPDATE notificaciones 
                    SET imagen=:imagen
                    WHERE titulo=:nombre_producto";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':nombre_producto'=>$nombre_producto,
                                    ':imagen'=>$imagen,
            ));
        }
    }
?>