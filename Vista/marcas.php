<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

<!-- Modal-CrearMarca -->
<div class="modal fade" id="modal_crear_marca" role="dialog">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Agregar Marca</h5>
            </div>
            <div class="modal-body">
                <form id="form-marca" enctype="multipart/form-data">
                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="nombre_marca">Marca</label>
                            <input type="text" name="nombre_marca" class="form-control" id="nombre_marca" placeholder="Ingrese el nombre de la marca.">
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="desc">Descripción</label>
                            <input type="text" name="desc" class="form-control" id="desc" placeholder="Ingrese la descripción de esta marca.">
                        </div>
                    </div>

                    <div class="form-group mb-3">
                        <label for="exampleInputFile">Logo</label>
                        <div class="input-group">
                            <div class="custom-file">
                                <input type="file" class="custom-file-input" name="logo" id="logo" lang="es">
                                <label class="custom-file-label" for="exampleInputFile">Selecciona el logo de esta marca</label>
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <button type="button" class="btn" style="background-color: #ddf0f0; color: #1a2c32;" data-bs-dismiss="modal">Cerrar</button>
                        <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Guardar</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>
<!-- /.Modal-CrearMarca -->

<!-- Modal-EditarMarca -->
<div class="modal fade" id="modal_editar_marca" role="dialog">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Editar Marca</h5>
            </div>
            <div class="modal-body">
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 id="widget_nombre_marca" class="widget-user-username"> </h3>
                        <h5 id="widget_desc_marca" class="widget-user-desc"> </h5>
                    </div>
                    <div class="widget-user-image">
                        <img id="widget_imagen_marca" class="img-circle elevation-2" src="" alt="Imagen Marca">
                    </div>
                    <div class="card-footer">
                        <div class="row">
                            
                        </div>
                    </div>
                </div>

                <form id="form-marca_editar" enctype="multipart/form-data">
                    <input id="id_marca_editar" type="hidden" name="id_marca_editar">
                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="editar_marca">Marca</label>
                            <input type="text" name="editar_marca" class="form-control" id="editar_marca" placeholder="Ingrese el nombre de la marca.">
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="editar_desc">Descripcion</label>
                            <input type="text" name="editar_desc" class="form-control" id="editar_desc" placeholder="Ingrese la descripción de esta marca.">
                        </div>
                    </div>

                    <div class="form-group mb-3">
                        <label for="exampleInputFile">Logo</label>
                        <div class="input-group">
                            <div class="custom-file">
                                <input type="file" class="custom-file-input" name="editar_logo" id="editar_logo" lang="es">
                                <label class="custom-file-label" for="exampleInputFile">Selecciona el logo de esta marca</label>
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <button type="button" class="btn" style="background-color: #ddf0f0; color: #1a2c32;" data-bs-dismiss="modal">Cerrar</button>
                        <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Guardar</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>
<!-- /.Modal-EditarMarca -->

<title>Marcas | Hathor</title>

<!-- Opciones-->
<section class="content-header">
    <div class="container-fluid">
        <div class="row mb-2">
            <div class="col-sm-6">
                <h1 id="btn_administrador">
                    <button class="btn" style="background-color: #3A7680; color: #ddf0f0;" title="Crear Marca" type="button" data-bs-toggle="modal" data-bs-target="#modal_crear_marca">
                        <i class="fas fa-plus-circle"></i>
                    </button>
                    Marcas
                </h1>
            </div>
            <div class="col-sm-6">
                <ol class="breadcrumb float-sm-right">
                    <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
                    <li class="breadcrumb-item active">Marcas</li>
                </ol>
            </div>
        </div>
    </div>
</section>
<!-- /.Opciones -->

<section class="content">
    <div class="card">
        <!-- TAB -->
        <div class="card-header p-2">
            <ul class="nav nav-pills">
                <li class="nav-item"><a class="nav-link active" href="#tab_marcas" data-toggle="tab" style="color:#1a2c32;">Marcas</a></li>
            </ul>
        </div>
        <div class="card-body">
            <div class="tab-content">
                <!-- MARCAS -->
                <div class="tab-pane active" id="tab_marcas">
                    <table id="marca" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Marca</th>
                                <th>Descripción</th>
                                <th>Logo</th>
                                <th>Fecha de creación</th>
                                <th>Opciones</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.MARCAS -->
            </div>
        </div>
        <!-- /.TAB -->
    </div>
</section>

<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/marcas.js"></script>