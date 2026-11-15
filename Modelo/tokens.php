<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Tokens{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function crear($token,$id_usuario){
            $sql = "INSERT INTO tokens(token,id_usuario)
                    VALUES(:token,:id_usuario)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':token'=>$token,
                            ':id_usuario'=>$id_usuario
            );
            $query->execute($variables);
        }

        function validar_token($id_usuario,$token){
            $sql = "SELECT * FROM tokens t
                    WHERE t.token=:token
                    AND t.id_usuario=:id_usuario 
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':token'=>$token,
                ':id_usuario'=>$id_usuario
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function remover_token($id_usuario,$token){
            $sql = "UPDATE tokens
                    SET estado=:estado
                    WHERE id_usuario=:id_usuario AND token=:token";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':token'=>$token,
                ':id_usuario'=>$id_usuario,
                ':estado'=>'I'
            ));
        }

        function eliminar_tokens(){
            $sql = "DELETE FROM tokens
                    WHERE estado=:estado";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':estado'=>'I',));
        }
    }
?>