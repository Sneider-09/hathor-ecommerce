<?php
  session_start();
  date_default_timezone_set('America/Bogota');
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
                            <button type="button" id="cerrar_modal_redactar_mensaje" class="btn" style="background-color: #ddf0f0; color: #1a2c32;" data-bs-dismiss="modal">Cerrar</button>
                            <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Enviar </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
    <!-- /.Modal-RedactarMensaje -->

    <!-- Modal-VerMensajeEliminado -->
    <div class="modal fade" id="modal_ver_mensaje_eliminado" role="dialog">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="asunto_modal"></h5>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label id="de_para_modal"></label>
                        </div>

                        <div id="botones_papelera" class="form-group mb-3">

                        </div>

                        <div class="form-group mb-3">
                            <label for="contenido_modal">Contenido:</label>
                            <span id="contenido_modal"></span>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <button type="button" id="cerrar_modal_redactar_mensaje" class="btn" style="background-color: #3A7680; color: #ddf0f0;" data-bs-dismiss="modal">Cerrar</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- /.Modal-VerMensajeEliminado -->

    <title>Mensajes | Hathor</title>

    <style>
        .redactar{
            border-color: #1a2c32
        }
        .redactar:active{
            background: #bfe1e2;
            color: #1a2c32;
        }
    </style>

    <section class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h1>Mensajes</h1>
                </div>
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
                        <li class="breadcrumb-item active">Papelera</li>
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
                                <a href="/Hathor/Vista/Mensajes/mensajes_enviados.php" class="nav-link">
                                    <i class="far fa-envelope" style="color: #315159;"></i> Enviados
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="/Hathor/Vista/Mensajes/mensajes_favoritos.php" class="nav-link">
                                    <i class="far fa-star" style="color: #315159;"></i> Favoritos
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="#" class="nav-link active" style="color: #315159;">
                                    <i class="far fa-trash-alt"></i> Papelera
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="col-md-9">
                <div class="card card-info card-outline">
                    <div class="card-header">
                        <h3 class="card-title">Papelera</h3>
                    </div>

                    <div class="card-body p-0">
                        <div class="mailbox-controls">
                            <button type="button" title="Seleccionar Todos" class="btn btn-default btn-sm checkbox-toggle">
                                <i class="far fa-square"></i>
                            </button>

                            <button type="button" title="Restaurar Seleccionados" class="btn btn-default btn-sm restaurar_mensajes">
                                <i class="fas fa-trash-restore"></i> Restaurar
                            </button>

                            <button type="button" title="Eliminar Seleccionados" class="btn btn-default btn-sm eliminar_mensajes">
                                <i class="far fa-trash-alt"></i> Eliminar definitivamente
                            </button>

                            <button type="button" title="Actualizar Mensajes" class="btn btn-default btn-sm actualizar_mensajes">
                                <i class="fas fa-sync-alt"></i>
                            </button>
                        </div>

                        <table id="mensajes_papelera" class="table table-hover mailbox-messages">
                            <thead style="background-color: #92cace; color: #1a2c32;">
                                <tr>
                                    <th></th>
                                    <th></th>
                                    <th>De/Para</th>
                                    <th>Asunto</th>
                                    <th>Fecha</th>
                                </tr>
                            </thead>
                            <tbody>

                            </tbody>
                        </table>

                    </div>
                </div>
            </div>
        </div>
    </section>

<?php
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Mensajes -->
<script src="/Hathor/Vista/Mensajes/mensajes_papelera.js"></script>