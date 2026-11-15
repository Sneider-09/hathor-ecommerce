<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Pedidos{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function guardar_pago($id_carrito,$valor,$recibo,$numero_pedido){
            $sql = "INSERT INTO pedidos(id_carrito,valor,recibo,numero_pedido)
                    VALUES(:id_carrito,:valor,:recibo,:numero_pedido)";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_carrito'=>$id_carrito,
                ':recibo'=>$recibo,
                ':valor'=>$valor,
                ':numero_pedido'=>$numero_pedido
            );
            $query->execute($variables);
        }

        function mostrar_pedidos($id_tienda){
            $sql = "SELECT pedidos.id as id_pedido,
                        pedidos.id_carrito as id_carrito,
                        pedidos.recibo as comprobante,
                        pedidos.numero_pedido as numero_pedido,
                        pedidos.fecha_creacion as fecha_pedido,
                        pedidos.estado as estado_pedido,
                        pedidos.valor as valor,
                        c.talla as talla,
                        c.cantidad as cantidad,
                        pt.id as id_producto_tienda,
                        pt.estado as estado,
                        p.id as id_producto,
                        p.nombre_producto as producto,
                        p.imagen_principal as imagen,
                        m.marca as marca,
                        m.logo as logo,
                        u.id as id_cliente,
                        u.nombres as nombres,
                        u.apellidos as apellidos,
                        u.identificacion as identificacion,
                        u.telefono as telefono
                FROM pedidos
                JOIN carrito c ON c.id=pedidos.id_carrito
                JOIN producto_tienda pt ON pt.id=c.id_producto_tienda
                JOIN producto p ON p.id=pt.id_producto
                JOIN marca m ON m.id=p.id_marca
                JOIN tienda t ON t.id=pt.id_tienda
                JOIN usuario u ON u.id=c.id_usuario
                AND pt.estado='A' AND pt.id_tienda=:id AND pedidos.estado='P'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function actualizar_estado_pedido($numero_pedido,$estado){
            $sql = "UPDATE pedidos
                    SET estado=:estado
                    WHERE numero_pedido=:numero_pedido";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':numero_pedido'=>$numero_pedido,
                ':estado'=>$estado
            );
            $query->execute($variables);
        }

        function mostrar_pedidos_entregados($id_tienda){
            $sql = "SELECT pedidos.id as id_pedido,
                        pedidos.id_carrito as id_carrito,
                        pedidos.recibo as comprobante,
                        pedidos.numero_pedido as numero_pedido,
                        pedidos.fecha_creacion as fecha_pedido,
                        pedidos.estado as estado_pedido,
                        pedidos.valor as valor,
                        c.talla as talla,
                        c.cantidad as cantidad,
                        pt.id as id_producto_tienda,
                        pt.estado as estado,
                        p.id as id_producto,
                        p.nombre_producto as producto,
                        p.imagen_principal as imagen,
                        m.marca as marca,
                        m.logo as logo,
                        u.id as id_cliente,
                        u.nombres as nombres,
                        u.apellidos as apellidos,
                        u.identificacion as identificacion,
                        u.telefono as telefono
                FROM pedidos
                JOIN carrito c ON c.id=pedidos.id_carrito
                JOIN producto_tienda pt ON pt.id=c.id_producto_tienda
                JOIN producto p ON p.id=pt.id_producto
                JOIN marca m ON m.id=p.id_marca
                JOIN tienda t ON t.id=pt.id_tienda
                JOIN usuario u ON u.id=c.id_usuario
                AND pt.estado='A' AND pt.id_tienda=:id AND pedidos.estado='E'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id_tienda));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function id_numero_pedido($numero_pedido){
            $sql = "SELECT pedidos.id_carrito as id_carrito,
                            c.cantidad as cantidad,
                            pedidos.valor as valor
                FROM pedidos
                JOIN carrito c ON c.id=pedidos.id_carrito
                WHERE numero_pedido=:numero_pedido AND pedidos.estado='P'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':numero_pedido'=>$numero_pedido));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function buscar_numero_pedido($id_carrito){
            $sql = "SELECT numero_pedido FROM pedidos
                    WHERE id_carrito=:id_carrito";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_carrito'=>$id_carrito));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>