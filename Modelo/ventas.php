<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Ventas{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function total_ventas($id_tienda){
            $sql = "SELECT COUNT(v.id) as num
                    FROM ventas v 
                    JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                    JOIN tienda t ON t.id=pt.id_tienda
                    WHERE id_tienda=:id_tienda AND v.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_tienda'=>$id_tienda
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function productos_vendidos($id_tienda){
            $sql = "SELECT v.id_producto_tienda as id_producto_tienda,
                            SUM(v.precio) as precio_total,
                            SUM(v.cantidad) as cantidad_total,
                            v.id_producto_tienda as id_producto_tienda,
                            p.imagen_principal as imagen,
                            p.nombre_producto as producto
                    FROM ventas v 
                    JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                    JOIN producto p ON p.id=pt.id_producto
                    JOIN tienda t ON t.id=pt.id_tienda
                    WHERE id_tienda=:id_tienda AND v.estado='A'
                    GROUP BY id_producto_tienda, p.nombre_producto";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_tienda'=>$id_tienda
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function total_producto_vendidos($id_tienda) {
            $sql = "SELECT COUNT(DISTINCT v.id_producto_tienda) as num
                    FROM ventas v 
                    JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                    JOIN producto p ON p.id=pt.id_producto
                    JOIN tienda t ON t.id=pt.id_tienda
                    WHERE id_tienda=:id_tienda AND v.estado='A'";
             $query = $this->acceso->prepare($sql);
             $query->execute(array(
                 ':id_tienda'=>$id_tienda
             ));
             $this->objetos = $query->fetchAll();
             return $this->objetos;
        }

        function ventas(){
            $sql = "SELECT SUM(cantidad) as cantidad,
                            fecha_creacion
                    FROM ventas WHERE estado='A'
                    GROUP BY MONTH(fecha_creacion)";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
        
        function producto_mas_vendido($id_tienda){
            $sql = "SELECT * FROM (
                            SELECT v.id_producto_tienda as id_producto_tienda,
                                SUM(v.precio) as precio_total,
                                SUM(v.cantidad) as cantidad_total,
                                p.imagen_principal as imagen,
                                p.nombre_producto as producto,
                                ROW_NUMBER() OVER (ORDER BY SUM(v.precio) DESC) as row_num
                            FROM ventas v 
                            JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                            JOIN producto p ON p.id=pt.id_producto
                            JOIN tienda t ON t.id=pt.id_tienda
                            WHERE id_tienda=:id_tienda AND v.estado='A'
                            GROUP BY v.id_producto_tienda, p.nombre_producto
                    ) AS ranked_products
                        WHERE row_num = 1";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_tienda'=>$id_tienda
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function producto_mayor_ingresos($id_tienda){
            $sql = "SELECT * FROM (
                            SELECT v.id_producto_tienda as id_producto_tienda,
                                SUM(v.precio) as precio_total,
                                SUM(v.cantidad) as cantidad_total,
                                p.imagen_principal as imagen,
                                p.nombre_producto as producto,
                                ROW_NUMBER() OVER (ORDER BY SUM(v.cantidad) DESC) as row_num
                            FROM ventas v 
                            JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                            JOIN producto p ON p.id=pt.id_producto
                            JOIN tienda t ON t.id=pt.id_tienda
                            WHERE id_tienda=:id_tienda AND v.estado='A'
                            GROUP BY v.id_producto_tienda, p.nombre_producto
                    ) AS ranked_products
                        WHERE row_num = 1";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_tienda'=>$id_tienda
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_ventas($id_tienda){
            $sql = "SELECT v.cantidad as cantidad,
                            v.fecha_creacion as fecha_compra,
                            v.precio as precio,
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_producto,
                            pt.stock as stock,
                            pt.descuento as descuento,
                            pt.estado_envio as envio,
                            p.nombre_producto as producto,
                            p.imagen_principal as imagen,
                            t.id as id_tienda,
                            u.id as id_comprador,
                            u.nombres as nombre_comprador,
                            u.apellidos as apellidos_comprador,
                            u.avatar as avatar_comprador,
                            t.nombre_tienda as tienda,
                            t.id_usuario as id_dueño_tienda
                    FROM ventas v
                    JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                    JOIN producto p ON p.id=pt.id_producto
                    JOIN tienda t ON t.id=pt.id_tienda
                    JOIN usuario u ON u.id=v.id_usuario
                    WHERE id_tienda=:id_tienda AND v.estado='A'
                    ORDER BY v.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_tienda'=>$id_tienda
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function total_clientes($id_tienda){
            $sql = "SELECT COUNT(DISTINCT v.id_usuario) as num
                    FROM ventas v 
                    JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                    JOIN tienda t ON t.id=pt.id_tienda
                    WHERE id_tienda=:id_tienda AND v.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_tienda'=>$id_tienda
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_clientes($id_tienda){
            $sql = "SELECT DISTINCT v.id_usuario as num,
                        u.nombres as nombres,
                        u.apellidos as apellidos,
                        u.email as email,
                        u.telefono as telefono,
                        u.avatar as avatar
                    FROM ventas v 
                    JOIN producto_tienda pt ON pt.id=v.id_producto_tienda
                    JOIN tienda t ON t.id=pt.id_tienda
                    JOIN usuario u ON u.id=v.id_usuario
                    WHERE id_tienda=:id_tienda AND v.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_tienda'=>$id_tienda
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function guardar_venta($id_usuario,$id_producto_tienda,$cantidad,$precio){
            $sql = "INSERT INTO ventas(id_usuario,id_producto_tienda,cantidad,precio)
                    VALUES(:id_usuario,:id_producto_tienda,:cantidad,:precio)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_usuario'=>$id_usuario,
                ':id_producto_tienda'=>$id_producto_tienda,
                ':cantidad'=>$cantidad,
                ':precio'=>$precio
            );
            $query->execute($variables);
        }

        function compras_usuario($id_usuario){
            $sql = "SELECT SUM(precio) as total_gastado,
                            SUM(cantidad) as pares_comprados
                    FROM ventas
                    WHERE id_usuario=:id_usuario AND estado='A'
                    GROUP BY id_usuario";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                ':id_usuario'=>$id_usuario
            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>