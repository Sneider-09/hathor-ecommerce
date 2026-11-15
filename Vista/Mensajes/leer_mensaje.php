<?php
    if(!empty($_GET['id']) && !empty('option')){
        session_start();
        date_default_timezone_set('America/Bogota');
        $_SESSION['message-verification'] = $_GET['id'];
        $_SESSION['message-option'] = $_GET['option'];
        include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>
        <!-- Modal-RedactarMensaje -->
        <div class="modal fade" id="modal_redactar_mensaje" role="dialog">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="exampleModalLabel">Mensaje Nuevo</h5>
                    </div>
                    <div class="modal-body">
                        <form id="form-mensaje" enctype="multipart/form-data">
                            <div class="form-group">
                                <input type="hidden" id="usuario_destino" name="usuario_destino">
                                <div class="form-group mb-3">
                                    <label for="para">Para</label>
                                    <select id="para" name="para" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%"></select>
                                </div>
                            </div>

                            <div class="form-group">
                                <div class="form-group mb-3">
                                    <label for="asunto">Asunto</label>
                                    <input type="text" name="asunto" class="form-control" id="asunto" placeholder="Defina el asunto.">
                                </div>
                            </div>

                            <div class="form-group">
                                <div class="form-group mb-3">
                                    <label for="contenido">Contenido</label>
                                    <textarea style="height: 100px" type="text" name="contenido" id="contenido" class="form-control" placeholder="Redacte el correo."></textarea>
                                </div>
                            </div>

                            <div class="modal-footer">
                                <button type="button" id="cerrar_modal_redactar_mensaje" class="btn" class="btn" style="background-color: #ddf0f0; color: #1a2c32;" data-bs-dismiss="modal">Cerrar</button>
                                <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Enviar </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        <!-- /.Modal-RedactarMensaje -->

        <title>Lectura | Hathor</title>

        <style>
            .redactar{
                border-color: #1a2c32
            }
            .redactar:active{
                background: #bfe1e2;
                color: #1a2c32;
            }
        </style>

        <!-- Content Header (Page header) -->
        <section class="content-header">
            <div class="container-fluid">
                <div class="row mb-2">
                    <div class="col-sm-6">
                        <h1 id="titulo_mensaje"></h1>
                    </div>
                    <div class="col-sm-6">
                        <ol class="breadcrumb float-sm-right">
                            <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
                            <li class="breadcrumb-item active">Lectura</li>
                        </ol>
                    </div>
                </div>
            </div>
        </section>

        <section class="content">
            <div class="row">
                <div class="col-md-3">
                    <button data-bs-toggle="modal" data-bs-target="#modal_redactar_mensaje" class="redactar btn btn-block mb-3">
                        <i class="fas fa-plus mr-2"></i> Redactar
                    </button>

                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Carpetas</h3>
                            <div class="card-tools">
                                <button type="button" class="btn btn-tool" data-card-widget="collapse">
                                    <i class="fas fa-minus"></i>
                                </button>
                            </div>
                        </div>

                        <div class="card-body p-0">
                            <ul class="nav nav-pills flex-column">
                                <li class="nav-item">
                                    <a id="recibidos" href="/Hathor/Vista/Mensajes/" class="nav-link" style="color: #315159;">
                                        
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a id="enviados" href="/Hathor/Vista/Mensajes/mensajes_enviados.php" class="nav-link" style="color: #315159;">
                                        <i class="far fa-envelope"></i> Enviados
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a id="favoritos" href="/Hathor/Vista/Mensajes/mensajes_favoritos.php" class="nav-link" style="color: #315159;">
                                        <i class="far fa-star"></i> Favoritos
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a id="papelera" href="/Hathor/Vista/Mensajes/mensajes_papelera.php" class="nav-link" style="color: #315159;">
                                        <i class="far fa-trash-alt"></i> Papelera
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-9">
                    <div id="contenido_mensaje" class="card card-info">
                        
                    </div>
                </div>
            </div>
        </section>

<?php
          include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php';
    }else{
        header('Location: /Hathor/');
    }
?>

<!-- Funciones-Lectura -->
<script src="/Hathor/Vista/Mensajes/leer_mensaje.js"></script>