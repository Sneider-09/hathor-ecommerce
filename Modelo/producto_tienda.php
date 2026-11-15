<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class ProductoTienda{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function mostrar_productos($id=null){
            if($id){
                $sql = "SELECT pt.id as id,
                            p.id as id_producto,
                            p.nombre_producto as producto,
                            p.sku as sku,
                            p.imagen_principal as imagen,
                            m.marca as marca,
                            m.logo as logo,
                            pt.estado_envio as envio,
                            pt.precio as precio,
                            pt.descuento as descuento, 
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.garantia as garantia, 
                            pt.stock as stock, 
                            pt.fecha_creacion as fecha_creacion,
                            pt.fecha_edicion as fecha_edicion,  
                            t.id as id_tienda,
                            t.nombre_tienda as tienda,
                            t.direccion as direccion,
                            u.id as id_usuario,
                            u.nombre_usuario as nombre_usuario,
                            u.avatar as avatar,
                            SUM(ta.disponibles) as disponibles
                    FROM producto_tienda pt
                    JOIN producto p ON p.id=pt.id_producto
                    JOIN marca m ON m.id=p.id_marca
                    JOIN tienda t ON t.id=pt.id_tienda
                    JOIN tallas ta ON ta.id_producto_tienda=pt.id
                    JOIN usuario u ON u.id=t.id_usuario
                    AND pt.estado='A' AND pt.id=:id";
                $query = $this->acceso->prepare($sql);
                $query->execute(array(':id'=>$id));
                $this->objetos = $query->fetchAll();
                return $this->objetos;
            }else{
                $sql = "SELECT pt.id as id,
                            p.id as id_producto,
                            p.nombre_producto as producto,
                            p.sku as sku,
                            p.imagen_principal as imagen,
                            m.marca as marca,
                            m.logo as logo,
                            pt.estado_envio as envio,
                            pt.precio as precio,
                            pt.descuento as descuento, 
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.garantia as garantia, 
                            pt.stock as stock,  
                            pt.fecha_creacion as fecha_creacion,
                            pt.fecha_edicion as fecha_edicion, 
                            t.id as id_tienda,
                            t.nombre_tienda as tienda,
                            t.direccion as direccion
                    FROM producto_tienda pt
                    JOIN producto p ON p.id=pt.id_producto
                    JOIN marca m ON m.id=p.id_marca
                    JOIN tienda t ON t.id=pt.id_tienda
                    AND pt.estado='A'";
                $query = $this->acceso->prepare($sql);
                $query->execute();
                $this->objetos = $query->fetchAll();
                return $this->objetos;
            }
        }

        function mostrar_productos_venta($id_tienda){
            $sql = "SELECT pt.id as id,
                        p.id as id_producto,
                        p.nombre_producto as producto,
                        p.sku as sku,
                        p.imagen_principal as imagen,
                        m.marca as marca,
                        m.logo as logo,
                        pt.estado_envio as envio,
                        pt.estado as estado,
                        pt.precio as precio,
                        pt.descuento as descuento, 
                        pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                        pt.garantia as garantia, 
                        pt.stock as stock, 
                        pt.fecha_creacion as fecha_creacion,
                        pt.fecha_edicion as fecha_edicion,  
                        t.id as id_tienda,
                        t.nombre_tienda as tienda,
                        t.direccion as direccion,
                        u.id as id_usuario,
                        u.nombre_usuario as nombre_usuario,
                        u.avatar as avatar
                FROM producto_tienda pt
                JOIN producto p ON p.id=pt.id_producto
                JOIN marca m ON m.id=p.id_marca
                JOIN tienda t ON t.id=pt.id_tienda
                JOIN usuario u ON u.id=t.id_usuario
                WHERE pt.estado='A' AND pt.id_tienda=:id
                GROUP BY pt.id";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_productos_retirados($id_tienda){
            $sql = "SELECT pt.id as id,
                        p.id as id_producto,
                        p.nombre_producto as producto,
                        p.sku as sku,
                        p.imagen_principal as imagen,
                        m.marca as marca,
                        m.logo as logo,
                        pt.estado_envio as envio,
                        pt.estado as estado,
                        pt.precio as precio,
                        pt.descuento as descuento, 
                        pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                        pt.garantia as garantia, 
                        pt.stock as stock, 
                        pt.fecha_creacion as fecha_creacion,
                        pt.fecha_edicion as fecha_edicion,  
                        t.id as id_tienda,
                        t.nombre_tienda as tienda,
                        t.direccion as direccion,
                        u.id as id_usuario,
                        u.nombre_usuario as nombre_usuario,
                        u.avatar as avatar
                FROM producto_tienda pt
                JOIN producto p ON p.id=pt.id_producto
                JOIN marca m ON m.id=p.id_marca
                JOIN tienda t ON t.id=pt.id_tienda
                JOIN usuario u ON u.id=t.id_usuario
                WHERE pt.estado='I' AND pt.id_tienda=:id ";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function vender_producto($precio_producto,$descuento_producto,$garantia_producto,$id_producto,$id_tienda){
            $sql = "INSERT INTO producto_tienda(precio,descuento,garantia,id_producto,id_tienda)
                    VALUES(:precio,:descuento,:garantia,:id_producto,:id_tienda)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':precio'=>$precio_producto,
                ':descuento'=>$descuento_producto,
                ':garantia'=>$garantia_producto,
                ':id_producto'=>$id_producto,
                ':id_tienda'=>$id_tienda,
            );
            $query->execute($variables);
        }

        function verificar_producto_venta($id_producto){
            $sql = "SELECT *
                    FROM producto_tienda
                    WHERE producto_tienda.id_producto=:id";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id'=>$id_producto
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function actualizar_estado_venta($id_producto){
            $sql = "UPDATE producto_tienda 
                    SET estado=:estado
                    WHERE id=:id_producto";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_producto'=>$id_producto,
                ':estado'=>'A'
            ));
        }

        function eliminar_inventario($id_producto){
            $sql = "UPDATE producto_tienda 
                    SET estado=:estado
                    WHERE id=:id_producto";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_producto'=>$id_producto,
                ':estado'=>'I'
            ));
        }

        function editar_venta($id_producto_tienda,$precio,$descuento,$garantia){
            $sql = "UPDATE producto_tienda 
                    SET precio=:precio,
                        descuento=:descuento,
                        garantia=:garantia
                    WHERE id=:id_producto_tienda";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':precio'=>$precio,
                ':descuento'=>$descuento,
                ':garantia'=>$garantia,
                ':id_producto_tienda'=>$id_producto_tienda
            );
            $query->execute($variables);
        }

        function ultimo_producto(){
            $sql = "SELECT MAX(id) as ultimo_producto
                    FROM producto_tienda";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function busqueda($frase) {
            // Divide la frase en palabras clave
            $palabras_clave = explode(" ", $frase);
        
            // Construye una parte de la consulta SQL para buscar coincidencias en diferentes campos
            $condiciones = [];
            foreach ($palabras_clave as $palabra) {
                $condiciones[] = "p.nombre_producto LIKE :palabra 
                                   OR p.nombre_corto LIKE :palabra 
                                   OR m.descripcion LIKE :palabra 
                                   OR m.marca LIKE :palabra
                                   OR s.subcategoria LIKE :palabra
                                   OR c.categoria LIKE :palabra
                                   OR carac.descripcion LIKE :palabra";
            }
        
            // Unir las condiciones con operadores OR
            $where_clause = implode(" OR ", $condiciones);
        
            // Consulta SQL completa
            $sql = "SELECT DISTINCT pt.id as id,
                            p.id as id_producto,
                            p.nombre_producto as producto,
                            p.sku as sku,
                            p.imagen_principal as imagen,
                            m.marca as marca,
                            m.logo as logo,
                            pt.estado_envio as envio,
                            pt.precio as precio,
                            pt.descuento as descuento, 
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.garantia as garantia, 
                            pt.stock as stock,  
                            pt.fecha_creacion as fecha_creacion,
                            pt.fecha_edicion as fecha_edicion, 
                            t.id as id_tienda,
                            t.nombre_tienda as tienda,
                            t.direccion as direccion,
                            s.subcategoria as subcategoria,
                            c.categoria as categoria
                    FROM producto_tienda pt
                    JOIN producto p ON p.id=pt.id_producto
                    JOIN marca m ON m.id=p.id_marca
                    JOIN tienda t ON t.id=pt.id_tienda
                    JOIN producto_subcategoria ps ON pt.id=ps.id_producto_tienda
                    JOIN subcategorias s ON s.id=ps.id_subcategoria
                    JOIN categorias c ON c.id=ps.id_categoria
                    JOIN caracteristica carac ON carac.id_producto_tienda=pt.id
                    AND pt.estado = 'A' 
                    WHERE ($where_clause)
                    ORDER BY p.fecha_creacion DESC";
        
            // Prepara y ejecuta la consulta SQL
            $query = $this->acceso->prepare($sql);
            
            // Bind de parámetros para cada palabra clave
            foreach ($palabras_clave as $palabra) {
                $parametro = '%' . $palabra . '%';
                $query->bindParam(':palabra', $parametro);
            }
        
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
        
        function sumar_stock($id_producto_tienda,$stock_nuevo){
            $sql = "UPDATE producto_tienda 
                    SET stock=:stock_nuevo
                    WHERE id=:id_producto_tienda";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':stock_nuevo'=>$stock_nuevo,
                ':id_producto_tienda'=>$id_producto_tienda
            );
            $query->execute($variables);
        }

        function restar_stock($id_producto_tienda,$stock_nuevo){
            $sql = "UPDATE producto_tienda 
                    SET stock= stock - :stock_nuevo
                    WHERE id=:id_producto_tienda";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':stock_nuevo'=>$stock_nuevo,
                ':id_producto_tienda'=>$id_producto_tienda
            );
            $query->execute($variables);
        }
        
    }
?>