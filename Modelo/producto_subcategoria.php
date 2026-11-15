<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class ProductoSubcategoria{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function mostrar_clasificacion($id_producto_tienda){
            $sql = "SELECT ps.id as id, 
                            s.id as id_subcategoria,
                            s.subcategoria as subcategoria,
                            c.id as id_categoria,
                            c.categoria as categoria
                FROM producto_subcategoria ps
                JOIN subcategorias s ON s.id=ps.id_subcategoria
                JOIN categorias c ON c.id=ps.id_categoria
                WHERE ps.id_producto_tienda=:id_producto_tienda AND ps.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function editar_producto_subcategoria($id_producto_tienda,$id_subcategoria,$id_categoria){
            $sql = "UPDATE producto_subcategoria 
                    SET id_subcategoria=:id_subcategoria,
                        id_categoria=:id_categoria
                    WHERE id_producto_tienda=:id_producto_tienda";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_producto_tienda'=>$id_producto_tienda,
                ':id_subcategoria'=>$id_subcategoria,
                ':id_categoria'=>$id_categoria,
            );
            $query->execute($variables);
        }

        function agregar_producto_subcategoria($id_producto_tienda,$id_subcategoria,$id_categoria){
            $sql = "INSERT INTO producto_subcategoria(id_producto_tienda,id_subcategoria,id_categoria)
                    VALUES(:id_producto_tienda,:id_subcategoria,:id_categoria)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_producto_tienda'=>$id_producto_tienda,
                ':id_subcategoria'=>$id_subcategoria,
                ':id_categoria'=>$id_categoria,
            );
            $query->execute($variables);
        }

        function buscar_producto_subcategoria($id_producto_tienda){
            $sql = "SELECT *
                FROM producto_subcategoria ps
                WHERE ps.id_producto_tienda=:id_producto_tienda AND ps.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_producto_tienda'=>$id_producto_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>