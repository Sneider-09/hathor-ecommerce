<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Carrito{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function agregar_carrito($talla,$cantidad,$url,$id_producto_tienda,$id_usuario){
            $sql = "INSERT INTO carrito(talla,cantidad,url,id_producto_tienda,id_usuario)
                    VALUES(:talla,:cantidad,:url,:id_producto_tienda,:id_usuario)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':talla'=>$talla,
                ':cantidad'=>$cantidad,
                ':url'=>$url,
                ':id_producto_tienda'=>$id_producto_tienda,
                ':id_usuario'=>$id_usuario,
            );
            $query->execute($variables);
        }

        function mostrar_carrito($id_usuario){
            $sql = "SELECT c.id as id,
                            c.url as url,
                            c.fecha_creacion as fecha_creacion,
                            p.nombre_producto as titulo,
                            p.imagen_principal as imagen,
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.precio as precio
                    FROM carrito c
                    JOIN producto_tienda pt ON c.id_producto_tienda=pt.id
                    JOIN producto p ON pt.id_producto=p.id
                    WHERE c.id_usuario=:id_usuario
                    AND c.estado='A' 
                    ORDER BY c.fecha_creacion DESC LIMIT 5";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_todos_carrito($id_usuario){
            $sql = "SELECT c.id as id,
                            c.id_producto_tienda as id_producto_tienda,
                            c.talla as talla,
                            c.cantidad as disponibles,
                            c.url as url,
                            c.estado as estado,
                            c.fecha_creacion as fecha_creacion,
                            p.nombre_producto as titulo,
                            p.imagen_principal as imagen,
                            pt.id as id_producto_tienda,
                            pt.estado_envio as envio,
                            pt.descuento as descuento,
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.precio as precio
                    FROM carrito c
                    JOIN producto_tienda pt ON c.id_producto_tienda=pt.id
                    JOIN producto p ON pt.id_producto=p.id
                    WHERE c.id_usuario=:id_usuario
                    AND c.estado='A' 
                    ORDER BY c.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_carrito_pagado($id_usuario){
            $sql = "SELECT c.id as id,
                            c.talla as talla,
                            c.cantidad as disponibles,
                            c.url as url,
                            c.estado as estado,
                            c.fecha_creacion as fecha_creacion,
                            p.nombre_producto as titulo,
                            p.imagen_principal as imagen,
                            pt.estado_envio as envio,
                            pt.descuento as descuento,
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.precio as precio
                    FROM carrito c
                    JOIN producto_tienda pt ON c.id_producto_tienda=pt.id
                    JOIN producto p ON pt.id_producto=p.id
                    WHERE c.id_usuario=:id_usuario
                    AND c.estado='P' 
                    ORDER BY c.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function pares_precio_total($id_usuario){
            $sql = "SELECT SUM(c.cantidad) as pares_totales,
                            SUM(pt.precio * c.cantidad) as subtotal,
                            SUM((pt.precio*(pt.descuento*0.01)) * c.cantidad) as descuento,
                            SUM((pt.precio - (pt.precio*(pt.descuento*0.01))) * c.cantidad) as total,
                            t.nombre_tienda as nombre_tienda,
                            t.direccion as direccion_tienda,
                            t.imagen_tienda as imagen_tienda
                    FROM carrito c
                    JOIN producto_tienda pt ON c.id_producto_tienda=pt.id
                    JOIN producto p ON pt.id_producto=p.id
                    JOIN tienda t ON pt.id_tienda=t.id
                    WHERE c.id_usuario=:id_usuario
                    AND c.estado='A' 
                    ORDER BY c.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function remover_carrito($id_carrito){
            $sql = "DELETE FROM carrito
                    WHERE id=:id_carrito";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_carrito'=>$id_carrito,));
        }

        function actualizar_estado_carrito($id_carrito,$estado){
            $sql = "UPDATE carrito 
                    SET estado=:estado
                    WHERE id=:id_carrito";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_carrito'=>$id_carrito,
                ':estado'=>$estado
            );
            $query->execute($variables);
        }

        function buscar_email_cliente($id_carrito){
            $sql = "SELECT u.email as email_cliente,
                            u.nombre_usuario as nombre_usuario
                    FROM carrito c
                    JOIN usuario u ON u.id=c.id_usuario
                    WHERE c.id=:id_carrito";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_carrito'=>$id_carrito));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_compras($id_usuario){
            $sql = "SELECT c.id as id,
                            c.url as url,
                            c.fecha_creacion as fecha_creacion,
                            p.nombre_producto as titulo,
                            p.imagen_principal as imagen,
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.precio as precio,
                            t.nombre_tienda as nombre_tienda,
                            t.razon_social as descripcion_tienda,
                            t.direccion as direccion_tienda,
                            t.imagen_tienda as imagen_tienda
                    FROM carrito c
                    JOIN producto_tienda pt ON c.id_producto_tienda=pt.id
                    JOIN tienda t ON pt.id_tienda=t.id
                    JOIN producto p ON pt.id_producto=p.id
                    WHERE c.id_usuario=:id_usuario
                    AND c.estado='E' 
                    ORDER BY c.fecha_creacion";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>