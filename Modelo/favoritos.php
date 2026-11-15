<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Favoritos{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        function favorito_usuario($usuario_sesion,$id_producto_tienda){
            $sql = "SELECT * FROM favoritos
                    WHERE id_usuario=:id_usuario
                    AND id_producto_tienda=:id_producto_tienda";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$usuario_sesion,
                                    ':id_producto_tienda'=>$id_producto_tienda
                            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function remover_favorito($id_favorito){
            $sql = "UPDATE favoritos
                    SET estado=:estado
                    WHERE id=:id_favorito";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_favorito'=>$id_favorito,
                                    ':estado'=>'I'
                            ));
        }

        function agregar_favorito($id_usuario,$id_producto_tienda,$id_favorito,$url){
            if($id_favorito!=''){
                $sql = "UPDATE favoritos
                        SET estado=:estado
                        WHERE id=:id_favorito";
                $query = $this->acceso->prepare($sql);
                $query->execute(array(':id_favorito'=>$id_favorito,
                                ':estado'=>'A'
                                ));
            }else{
                $sql = "INSERT INTO favoritos(url,id_usuario,id_producto_tienda)
                        VALUES(:url,:id_usuario,:id_producto_tienda)";
                $query = $this->acceso->prepare($sql);
                $query->execute(array(':url'=>$url,
                                        ':id_usuario'=>$id_usuario,
                                        ':id_producto_tienda'=>$id_producto_tienda
                                ));
            }
        }

        function mostrar_favoritos($id_usuario){
            $sql = "SELECT f.id as id,
                            f.url as url,
                            f.fecha_creacion as fecha_creacion,
                            p.nombre_producto as titulo,
                            p.imagen_principal as imagen,
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.precio as precio 
                    FROM favoritos f
                    JOIN producto_tienda pt ON f.id_producto_tienda=pt.id
                    JOIN producto p ON pt.id_producto=p.id
                    WHERE f.id_usuario=:id_usuario
                    AND f.estado='A' 
                    ORDER BY f.fecha_creacion DESC LIMIT 5";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_todos_favoritos($id_usuario){
            $sql = "SELECT f.id as id,
                            f.url as url,
                            f.fecha_creacion as fecha_creacion,
                            p.nombre_producto as titulo,
                            p.imagen_principal as imagen,
                            pt.precio - (pt.precio*(pt.descuento*0.01)) as precio_descuento,
                            pt.precio as precio 
                    FROM favoritos f
                    JOIN producto_tienda pt ON f.id_producto_tienda=pt.id
                    JOIN producto p ON pt.id_producto=p.id
                    WHERE f.id_usuario=:id_usuario
                    AND f.estado='A' 
                    ORDER BY f.fecha_creacion DESC";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function favoritos_tienda() {
            $sql = "SELECT id_producto_tienda, 
                            COUNT(id) as total,
                            (SELECT COUNT(*) FROM favoritos WHERE estado='A') as total_general
                    FROM favoritos
                    WHERE estado='A'
                    GROUP BY id_producto_tienda";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function total_favoritos() {
            $sql = "SELECT COUNT(*) as total_general
                    FROM favoritos
                    WHERE estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function información_favoritos() {
            $sql = "SELECT f.id as id,
                            f.url as url,
                            f.fecha_creacion as fecha_creacion,
                            p.nombre_producto as titulo,
                            p.imagen_principal as imagen,
                            u.nombres as nombres,
                            u.apellidos as apellidos
                    FROM favoritos f
                    JOIN producto_tienda pt ON f.id_producto_tienda=pt.id
                    JOIN producto p ON pt.id_producto=p.id
                    JOIN usuario u ON f.id_usuario=u.id
                    WHERE f.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute();
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>