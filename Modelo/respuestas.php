<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Respuestas{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function mostrar_respuestas($id_pregunta){
            $sql = "SELECT * 
                    FROM respuestas r
                    WHERE r.id_pregunta=:id_pregunta
                    AND r.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_pregunta'=>$id_pregunta));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function guardar_respuesta($valor_respuesta,$id_pregunta){
            $sql = "INSERT INTO respuestas(contenido,id_pregunta)
                    VALUES(:valor_respuesta,:id_pregunta)";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':valor_respuesta'=>$valor_respuesta,
                                    ':id_pregunta'=>$id_pregunta
                            ));

            $sql = "UPDATE preguntas 
                    SET respuesta=:estado
                    WHERE id=:id_pregunta";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':estado'=>1,
                                ':id_pregunta'=>$id_pregunta
                            ));
        }
    }
?>