<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Producto{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function mostrar_todos_productos(){
            $sql = "SELECT p.id,
                    p.nombre_producto,
                    p.nombre_corto,
                    p.sku,
                    p.imagen_principal,
                    p.fecha_creacion,
                    p.fecha_edicion,
                    m.id as id_marca,
                    m.marca,
                    m.logo 
                    FROM producto p
                    JOIN marca m ON p.id_marca=m.id
                    WHERE p.estado='A'
                    ORDER BY p.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function buscar_producto_diferente($nombre,$id){
            $sql = "SELECT * FROM producto p
                    WHERE p.nombre_producto=:nombre
                    AND p.id!=:id_producto 
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':nombre'=>$nombre,
                ':id_producto'=>$id
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function informacion_producto($id_producto){
            $sql = "SELECT * FROM producto p
                    WHERE p.id=:id_producto
                    AND p.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto'=>$id_producto));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function verificar_sku($sku){
            //echo 'verificado';
            $sql = "SELECT * FROM producto
                    WHERE sku=:sku";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':sku'=>$sku));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function guardar_producto($nombre_producto,$nombre_corto,$sku,$nombre_imagen,$id_marca){
            $sql = "INSERT INTO producto(nombre_producto,nombre_corto,sku,imagen_principal,id_marca)
                    VALUES(:nombre_producto,:nombre_corto,:sku,:imagen_principal,:id_marca)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':nombre_producto'=>$nombre_producto,
                ':nombre_corto'=>$nombre_corto,
                ':sku'=>$sku,
                ':imagen_principal'=>$nombre_imagen,
                ':id_marca'=>$id_marca,
            );
            $query->execute($variables);
        }

        function editar_producto($id_producto,$nombre_producto,$nombre_corto,$sku,$nombre_imagen){
            if($nombre_imagen!='.'){
                $sql = "UPDATE producto 
                        SET nombre_producto=:nombre_producto,
                            nombre_corto=:nombre_corto, 
                            sku=:sku
                            imagen_principal=:nombre_imagen    
                        WHERE id=:id_producto";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                    ':id_producto'=>$id_producto,
                    ':nombre_producto'=>$nombre_producto,
                    ':nombre_corto'=>$nombre_corto,
                    ':sku'=>$sku,
                    ':nombre_imagen'=>$nombre_imagen
                );
                $query->execute($variables);
            }else{
                $sql = "UPDATE producto 
                        SET nombre_producto=:nombre_producto,
                            nombre_corto=:nombre_corto, 
                            sku=:sku
                        WHERE id=:id_producto";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                    ':id_producto'=>$id_producto,
                    ':nombre_producto'=>$nombre_producto,
                    ':nombre_corto'=>$nombre_corto,
                    ':sku'=>$sku
                );
                $query->execute($variables);
            }
        }

        function buscar_producto($nombre_producto){
            $sql = "SELECT * FROM producto
                    WHERE producto.nombre_producto=:nombre_producto
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':nombre_producto'=>$nombre_producto));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function buscar_producto_marca($id_marca){
            $sql = "SELECT COUNT(id_marca) as cantidad
                    FROM producto
                    WHERE producto.id_marca=:id_marca
                    AND estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_marca'=>$id_marca));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function eliminar_producto($id_producto){
            $sql = "UPDATE producto 
                    SET estado=:estado
                    WHERE id=:id_producto";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_producto'=>$id_producto,
                ':estado'=>'I'
            ));
        }
    }
?>