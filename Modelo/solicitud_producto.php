<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class SolicitudProducto{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function buscar_solicitud_producto($nombre){
            $sql = "SELECT * FROM solicitud_marca sm
                    WHERE sm.nombre=:nombre
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':nombre'=>$nombre));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function guardar_solicitud_producto($nombre_producto,$nombre_corto,$sku,$detalles,$nombre_imagen,$id_marca,$id_usuario){
            $sql = "INSERT INTO solicitud_producto(nombre_producto,nombre_corto,sku,detalles,imagen,id_marca,id_usuario)
                    VALUES(:nombre_producto,:nombre_corto,:sku,:detalles,:imagen,:id_marca,:id_usuario)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':nombre_producto'=>$nombre_producto,
                ':nombre_corto'=>$nombre_corto,
                ':sku'=>$sku,
                ':detalles'=>$detalles,
                ':imagen'=>$nombre_imagen,
                ':id_marca'=>$id_marca,
                ':id_usuario'=>$id_usuario
            );
            $query->execute($variables);
        }

        function mostrar_solicitudes_productos($id_usuario){
            $sql = "SELECT * FROM solicitud_producto sp
                    WHERE sp.id_usuario=:id_usuario 
                    AND estado='A'
                    ORDER BY fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function informacion_solicitud($id_solicitud){
            $sql = "SELECT * FROM solicitud_producto sp    
                    WHERE sp.id=:id_solicitud
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_solicitud'=>$id_solicitud));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function editar_solicitud($id_solicitud,$nombre_producto,$nombre_corto,$sku,$detalles,$nombre_logo,$id_marca){
            if($nombre_logo!='.'){
                $sql = "UPDATE solicitud_producto 
                        SET nombre_producto=:nombre_producto,nombre_corto=:nombre_corto,sku=:sku,detalles=:detalles,imagen=:imagen,estado_solicitud=:estado_solicitud,id_marca=:id_marca
                        WHERE id=:id_solicitud";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                    ':id_solicitud'=>$id_solicitud,
                    ':nombre_producto'=>$nombre_producto,
                    ':nombre_corto'=>$nombre_corto,
                    ':sku'=>$sku,
                    ':detalles'=>$detalles,
                    ':imagen'=>$nombre_logo,
                    ':estado_solicitud'=>'0',
                    ':id_marca'=>$id_marca,
                );
                $query->execute($variables);
            }else{
                $sql = "UPDATE solicitud_producto 
                        SET nombre_producto=:nombre_producto,nombre_corto=:nombre_corto,sku=:sku,detalles=:detalles,estado_solicitud=:estado_solicitud,id_marca=:id_marca
                        WHERE id=:id_solicitud";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                    ':id_solicitud'=>$id_solicitud,
                    ':nombre_producto'=>$nombre_producto,
                    ':nombre_corto'=>$nombre_corto,
                    ':sku'=>$sku,
                    ':detalles'=>$detalles,
                    ':estado_solicitud'=>'0',
                    ':id_marca'=>$id_marca,
                );
                $query->execute($variables);
            }
        }

        function elimar_solicitud_producto($id_solicitud){
            $sql = "UPDATE solicitud_producto 
                    SET estado=:estado
                    WHERE id=:id_solicitud";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_solicitud'=>$id_solicitud,
                ':estado'=>'I'
            ));
        }

        function enviar_solicitud_producto($id_solicitud){
            $sql = "UPDATE solicitud_producto 
                    SET estado_solicitud=:estado_solicitud
                    WHERE id=:id_solicitud";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_solicitud'=>$id_solicitud,
                ':estado_solicitud'=>'1'
            ));
        }

        function solicitudes_aprobar(){
            $sql = "SELECT  sp.id as id,
                            sp.nombre_producto as nombre_producto,
                            sp.nombre_corto as nombre_corto,
                            sp.sku as sku,
                            sp.detalles as detalles,
                            sp.imagen as imagen,
                            sp.fecha_creacion as fecha_creacion,
                            u.nombres as nombres,
                            u.apellidos as apellidos,
                            m.marca as marca
                    FROM solicitud_producto sp
                    JOIN usuario u ON sp.id_usuario=u.id
                    JOIN marca m ON sp.id_marca=m.id
                    WHERE sp.estado='A'
                    AND sp.estado_solicitud=:estado_solicitud
                    ORDER BY sp.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':estado_solicitud'=>'1'));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function aprobar_solicitud($id_solicitud,$id_usuario){
            $sql = "UPDATE solicitud_producto 
                    SET estado_solicitud=:estado_solicitud, aprobado_por=:aprobado_por
                    WHERE id=:id_solicitud";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_solicitud'=>$id_solicitud,
                ':estado_solicitud'=>'2',
                ':aprobado_por'=>$id_usuario
            ));
        }

        function rechazar_solicitud($id_solicitud,$id_usuario,$observacion){
            $sql = "UPDATE solicitud_producto 
                    SET estado_solicitud=:estado_solicitud, aprobado_por=:aprobado_por, observacion=:observacion
                    WHERE id=:id_solicitud";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_solicitud'=>$id_solicitud,
                ':estado_solicitud'=>'3',
                ':aprobado_por'=>$id_usuario,
                ':observacion'=>$observacion
            ));
        }
    }
?>