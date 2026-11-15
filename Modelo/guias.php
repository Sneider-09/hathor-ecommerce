<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Guias{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function guardar_guia($id_carrito,$img_guia){
            $sql = "INSERT INTO guias(id_carrito,img_guia)
                    VALUES(:id_carrito,:img_guia)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_carrito'=>$id_carrito,
                ':img_guia'=>$img_guia
            );
            $query->execute($variables);
        }

        function buscar_guia($id_carrito){
            $sql = "SELECT img_guia FROM guias
                    WHERE id_carrito=:id_carrito";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_carrito'=>$id_carrito));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>