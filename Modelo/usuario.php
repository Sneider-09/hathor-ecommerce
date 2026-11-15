<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Modelo/conexion_bd.php';

    class Usuario{
        var $objetos;
        
        public function __construct(){
            $db = new Conexion();
            $this->acceso = $db->pdo;
        }

        /*function iniciar_sesion($nombre_usuario,$pass){
            //echo 'conectado';
            $sql = "SELECT * FROM usuario
                    WHERE nombre_usuario=:nombre_usuario AND pass=:pass";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':nombre_usuario'=>$nombre_usuario,':pass'=>$pass));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }*/

        function verificar_usuario($nombre_usuario){
            //echo 'verificado';
            $sql = "SELECT * FROM usuario
                    WHERE nombre_usuario=:nombre_usuario";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':nombre_usuario'=>$nombre_usuario));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function verificar_correo($correo){
            //echo 'verificado';
            $sql = "SELECT * FROM usuario
                    WHERE email=:correo";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':correo'=>$correo));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function registrar_usuario($nombres,$apellidos,$identificacion,$telefono,$nombre_usuario,$pass,$email,$hash){
            $sql = "INSERT INTO usuario(nombre_usuario,pass,nombres,apellidos,identificacion,email,telefono,hashs,id_tipo)
                    VALUES(:nombre_usuario,:pass,:nombres,:apellidos,:identificacion,:email,:telefono,:hashs,:id_tipo)";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':nombre_usuario'=>$nombre_usuario,
                                    ':pass'=>$pass,
                                    ':nombres'=>$nombres,
                                    ':apellidos'=>$apellidos,
                                    ':identificacion'=>$identificacion,
                                    ':email'=>$email,
                                    ':telefono'=>$telefono,
                                    ':hashs'=>$hash,
                                    ':id_tipo'=>5));
        }

        function verificar_hash($hash){
            //echo 'verificado';
            $sql = "SELECT * FROM usuario
                    WHERE hashs=:hashs";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':hashs'=>$hash));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function activar_cuenta($hash){
            $sql = "UPDATE usuario
                    SET estado=:estado
                    WHERE hashs=:hashs";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':hashs'=>$hash,
                                    ':estado'=>'A'
                            ));
        }

        function datos_usuario($id){
            $sql = "SELECT * FROM usuario
                    JOIN tipo_usuario ON usuario.id_tipo=tipo_usuario.id
                    WHERE usuario.id=:id";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id'=>$id));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function editar_datos($id_usuario,$nombres,$apellidos,$identificacion,$telefono,$email,$nombre){
            if($nombre!=''){
                $sql = "UPDATE usuario SET nombres=:nombres,
                                apellidos=:apellidos,
                                identificacion=:identificacion,
                                email=:email,
                                telefono=:telefono,
                                avatar=:avatar
                WHERE id=:id_usuario";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                                ':id_usuario'=>$id_usuario,
                                ':nombres'=>$nombres,
                                ':apellidos'=>$apellidos,
                                ':identificacion'=>$identificacion,
                                ':email'=>$email,
                                ':telefono'=>$telefono,
                                ':avatar'=>$nombre
                );
                $query->execute($variables);
            }else{
                $sql = "UPDATE usuario SET nombres=:nombres,
                                apellidos=:apellidos,
                                identificacion=:identificacion,
                                email=:email,
                                telefono=:telefono
                WHERE id=:id_usuario";
                $query = $this->acceso->prepare($sql);
                $variables = array(
                                ':id_usuario'=>$id_usuario,
                                ':nombres'=>$nombres,
                                ':apellidos'=>$apellidos,
                                ':identificacion'=>$identificacion,
                                ':email'=>$email,
                                ':telefono'=>$telefono
                );
                $query->execute($variables);
            }
        }

        /*function comprobar_contrasena($id_usuario,$contrasena_actual){
            //echo 'verificado';
            $sql = "SELECT * FROM usuario
                    WHERE id=:id_usuario AND pass=:contrasena_actual";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':id_usuario'=>$id_usuario,':contrasena_actual'=>$contrasena_actual));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }*/

        function cambiar_contrasena($id_usuario,$contrasena_nueva){
            $sql = "UPDATE usuario SET pass=:contrasena_nueva
                    WHERE id=:id_usuario";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':id_usuario'=>$id_usuario,
                            ':contrasena_nueva'=>$contrasena_nueva
            );
            $query->execute($variables);
        }

        function buscar_administrador(){
            //echo 'verificado';
            $sql = "SELECT * FROM usuario
                    WHERE id_tipo=:var";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                                ':var'=>2
                            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function buscar_vendedor(){
            //echo 'verificado';
            //echo 'verificado';
            $sql = "SELECT * FROM usuario
                    WHERE id_tipo=:var";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(
                                ':var'=>3
                            ));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function mostrar_destinatarios($id_usuario){
            $sql = "SELECT * FROM usuario
                    WHERE usuario.id!=:id_usuario 
                    AND usuario.estado='A'
                    AND usuario.id_tipo!='5'";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                ':id_usuario'=>$id_usuario
            );
            $query->execute($variables);
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function usuario($email){
            $sql = "SELECT * FROM usuario
                    WHERE usuario.email=:email
                    AND usuario.estado='A'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':email'=>$email));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }

        function cambiar_cargo($id_usuario,$id_tipo){
            $sql = "UPDATE usuario SET id_tipo=:id_tipo
                    WHERE id=:id_usuario";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':id_usuario'=>$id_usuario,
                            ':id_tipo'=>$id_tipo
            );
            $query->execute($variables);
        }

        function suspender_usuario($id_usuario,$estado){
            $sql = "UPDATE usuario SET estado=:estado
                    WHERE id=:id_usuario";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':id_usuario'=>$id_usuario,
                            ':estado'=>$estado
            );
            $query->execute($variables);
        }

        function cambiar_cliente($id_usuario){
            $sql = "UPDATE usuario SET id_tipo=5
                    WHERE id=:id_usuario";
            $query = $this->acceso->prepare($sql);
            $variables = array(
                            ':id_usuario'=>$id_usuario
            );
            $query->execute($variables);
        }

        function buscar_candidato($email){
            $sql = "SELECT * FROM usuario
                    WHERE usuario.email=:email
                    AND usuario.estado='A' AND usuario.id_tipo='5'";
            $query = $this->acceso->prepare($sql);
            $query->execute(array(':email'=>$email));
            $this->objetos = $query->fetchAll();
            return $this->objetos;
        }
    }
?>