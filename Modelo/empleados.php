<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Empleados{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function empleado_tienda($id_usuario){
            $sql = "SELECT id_tienda FROM empleados
                    WHERE id_usuario=:id_usuario";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_empleados($id_tienda){
            $sql = "SELECT e.id_usuario as id_empleado,
                            e.fecha_creacion as fecha_creacion,
                            e.fecha_creacion as fecha_edicion,
                            e.estado as estado,
                            u.nombres as nombres,
                            u.apellidos as apellidos,
                            u.email as email,
                            u.telefono as telefono,
                            u.avatar as avatar,
                            tu.tipo as tipo_usuario
                    FROM empleados e
                    JOIN usuario u ON u.id=e.id_usuario
                    JOIN tipo_usuario tu ON tu.id=u.id_tipo
                    WHERE id_tienda=:id_tienda
                    AND e.estado='A' OR e.estado='S'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_tienda'=>$id_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function informacion_empleado($id_empleado){
            $sql = "SELECT *
                    FROM empleados
                    WHERE id_usuario=:id_empleado
                    AND estado='A' OR estado='S'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_empleado'=>$id_empleado));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function suspender_activar_empleado($id_empleado,$estado){
            $sql = "UPDATE empleados SET estado=:estado
                    WHERE id_usuario=:id_empleado";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':id_empleado'=>$id_empleado,
                            ':estado'=>$estado
            );
            $query->execute($variables);
        }

        function despedir_empleado($id_empleado){
            $sql = "UPDATE empleados SET estado='I'
                    WHERE id_usuario=:id_empleado";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':id_empleado'=>$id_empleado
            );
            $query->execute($variables);
        }

        function registrar_empleado($id_usuario,$id_tienda){
            $sql = "INSERT INTO empleados(id_usuario,id_tienda)
                    VALUES(:id_usuario,:id_tienda)";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario,
                                    ':id_tienda'=>$id_tienda));
        }
    }
?>