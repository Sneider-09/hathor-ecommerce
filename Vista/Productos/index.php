<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

<!-- Modal-CrearProducto -->
<div class="modal fade" id="modal_crear_producto" role="dialog">
    <div class="modal-dialog modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Agregar Producto</h5>
            </div>
            <div class="modal-body">
                <form id="form-producto" enctype="multipart/form-data">
                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="marca">Marca</label>
                            <select id="marca" name="marca" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="nombre_producto">Producto</label>
                            <input type="text" name="nombre_producto" class="form-control" id="nombre_producto" placeholder="Ingrese el nombre del producto.">
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="nombre_corto">Nombre Corto</label>
                            <input type="text" name="nombre_corto" class="form-control" id="nombre_corto" placeholder="Ingrese un nombre corto para el producto.">
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="sku">SKU</label>
                            <input type="text" name="sku" class="form-control" id="sku" placeholder="Ingrese el código del producto.">
                        </div>
                    </div>

                    <div class="form-group mb-3">
                        <label for="exampleInputFile">Imagen</label>
                        <div class="input-group">
                            <div class="custom-file">
                                <input type="file" class="custom-file-input" name="imagen" id="imagen">
                                <label class="custom-file-label" for="exampleInputFile">Selecciona la imagen de este producto</label>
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
<!-- /.Modal-CrearProducto -->

<!-- Modal-EditarProducto -->
<div class="modal fade" id="modal_editar_producto" role="dialog">
    <div class="modal-dialog modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Editar Producto</h5>
            </div>
            <div class="modal-body">
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 id="widget_nombre_producto" class="widget-user-username"> </h3>
                        <h5 id="widget_marca" class="widget-user-desc"> </h5>
                    </div>
                    <div class="widget-user-image">
                        <img id="widget_imagen_producto" class="img-circle elevation-2" src="" alt="Imagen Producto">
                    </div>
                    <div class="card-footer">
                        <div class="row">
                            
                        </div>
                    </div>
                </div>

                <form id="form-producto_editar" enctype="multipart/form-data">
                    <input id="id_producto_editar" type="hidden" name="id_producto_editar">
                    <input id="editar_producto_oculto" type="hidden" name="editar_producto_oculto">
                    <input id="editar_sku_oculto" type="hidden" name="editar_sku_oculto">
                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="editar_producto">Producto</label>
                            <input type="text" name="editar_producto" class="form-control" id="editar_producto" placeholder="Ingrese el nombre del producto.">
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="editar_nombre_corto">Nombre Corto</label>
                            <input type="text" name="editar_nombre_corto" class="form-control" id="editar_nombre_corto" placeholder="Ingrese la abreabiación del nombre.">
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="form-group mb-3">
                            <label for="editar_sku">SKU</label>
                            <input type="text" name="editar_sku" class="form-control" id="editar_sku" placeholder="Ingrese el código SKU.">
                        </div>
                    </div>

                    <div class="form-group mb-3">
                        <label for="exampleInputFile">Imagen</label>
                        <div class="input-group">
                            <div class="custom-file">
                                <input type="file" class="custom-file-input" name="editar_imagen" id="editar_imagen" lang="es">
                                <label class="custom-file-label" for="exampleInputFile">Seleccione la imágen para este producto</label>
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
<!-- /.Modal-EditarProducto -->

<title>Productos | Hathor</title>

<!-- Opciones-->
<section class="content-header">
    <div class="container-fluid">
        <div class="row mb-2">
            <div class="col-sm-6">
                <h1 id="btn_administrador">
                    <button class="btn" style="background-color: #3A7680; color: #ddf0f0;" title="Crear Producto" type="button" data-bs-toggle="modal" data-bs-target="#modal_crear_producto">
                        <i class="fas fa-plus-circle"></i>
                    </button>
                    Productos
                </h1>
            </div>
            <div class="col-sm-6">
                <ol class="breadcrumb float-sm-right">
                    <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
                    <li class="breadcrumb-item active">Productos</li>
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
                <li class="nav-item"><a class="nav-link active" href="#tab_productos" data-toggle="tab" style="color:#1a2c32;">Productos</a></li>
            </ul>
        </div>
        <div class="card-body">
            <div class="tab-content">
                <!-- PRODUCTOS -->
                <div class="tab-pane active" id="tab_productos">
                    <table id="productos" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Productos</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.PRODUCTOS -->
            </div>
        </div>
        <!-- /.TAB -->
    </div>
</section>

<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/Productos/index.js"></script>