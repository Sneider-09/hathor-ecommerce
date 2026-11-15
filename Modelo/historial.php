<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Historial{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function mostrar_historial($id_usuario){
            $sql = "SELECT historial.id as id,descripcion,fecha,historial,tipo_historial.icono as th_icono,
                            modulo, modulo.icono as m_icono 
                    FROM historial 
                    JOIN tipo_historial ON id_tipo_historial=tipo_historial.id 
                    JOIN modulo ON id_modulo=modulo.id 
                    WHERE id_usuario=:id_usuario 
                    ORDER BY fecha DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function crear_historial($descripcion,$tipo_historial,$modulo,$id_usuario){
            $sql = "INSERT INTO historial(descripcion,id_tipo_historial,id_modulo,id_usuario)
                    VALUES(:descripcion,:id_tipo_historial,:id_modulo,:id_usuario)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':descripcion'=>$descripcion,
                            ':id_tipo_historial'=>$tipo_historial,
                            ':id_modulo'=>$modulo,
                            ':id_usuario'=>$id_usuario
            );
            $query->execute($variables);
        }
    }
?>