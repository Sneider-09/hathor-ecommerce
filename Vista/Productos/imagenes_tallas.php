<?php
if (!empty($_GET['id']) && $_GET['producto'] && $_GET['img']) {
    session_start();
    date_default_timezone_set('America/Bogota');
    $_SESSION['id_producto_tienda'] = $_GET['id'];

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

    <title><?php echo $_GET['producto'] ?> | Hathor</title>

    <!-- Modal-AgregarImagen -->
    <div class="modal fade" id="modal_agregar_imagen" role="dialog">
        <div class="modal-dialog modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Agregar Imagen</h5>
                </div>
                <div class="modal-body">
                    <form id="form-imagen" enctype="multipart/form-data">
                        <div class="form-group mb-3">
                            <label for="exampleInputFile">Imagen</label>
                            <div class="input-group">
                                <div class="custom-file">
                                    <input type="file" class="custom-file-input" name="imagen" id="imagen" lang="es">
                                    <label class="custom-file-label" for="exampleInputFile">Selecciona la imagen para el producto</label>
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
    <!-- /.Modal-AgregarImagen -->

    <!-- Modal-AgregarTalla -->
    <div class="modal fade" id="modal_agregar_talla" role="dialog">
        <div class="modal-dialog modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Agregar Talla</h5>
                </div>
                <div class="modal-body">
                    <form id="form-talla">
                        <div class="form-group mb-3">
                            <label for="talla">Talla</label>
                            <input type="text" name="talla" class="form-control" id="talla" placeholder="Ingresa la nueva talla.">
                        </div>

                        <div class="form-group mb-3">
                            <label for="titulo">Pares disponibles</label>
                            <input type="text" name="pares_disponibles" class="form-control" id="pares_disponibles" placeholder="Ingrese los pares disponibles en esta talla.">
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
    <!-- /.Modal-AgregarTalla -->

    <!-- Modal-AgregarCaracteristica -->
    <div class="modal fade" id="modal_crear_caracteristica" role="dialog">
        <div class="modal-dialog modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Agregar Caracteristica</h5>
                </div>
                <div class="modal-body">
                    <form id="form-caracteristica">
                        <div class="form-group mb-3">
                            <label for="titulo">Caracteristica</label>
                            <input type="text" name="titulo" class="form-control" id="titulo" placeholder="Ingresa el titulo para la nueva caracteristica.">
                        </div>

                        <div class="form-group mb-3">
                            <label for="descripcion">Descripción</label>
                            <textarea style="height: 100px" type="text" name="descripcion" class="form-control" id="descripcion" class="form-control" placeholder="Describe brevemente de que trata la caracteristica."></textarea>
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
    <!-- /.Modal-AgregarCaracteristica -->

    <!-- Modal-EditarCaracteristica -->
    <div class="modal fade" id="modal_editar_caracteristica" role="dialog">
        <div class="modal-dialog modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Editar Caracteristica</h5>
                </div>
                <div class="modal-body">
                    <form id="form-editar_caracteristica">
                        <input id="id_caracteristica_editar" type="hidden" name="id_caracteristica_editar">
                        <div class="form-group mb-3">
                            <label for="editar_titulo">Caracteristica</label>
                            <input type="text" name="editar_titulo" class="form-control" id="editar_titulo" placeholder="Ingresa el titulo para la nueva caracteristica.">
                        </div>

                        <div class="form-group mb-3">
                            <label for="editar_descripcion">Descripción</label>
                            <textarea style="height: 100px" type="text" name="editar_descripcion" class="form-control" id="editar_descripcion" class="form-control" placeholder="Describe brevemente de que trata la caracteristica."></textarea>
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
    <!-- /.Modal-EditarCaracteristica -->

    <!-- Opciones-->
    <section class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h1>
                        <i class="nav-icon fas fa-cash-register"></i>
                        Agregar más detalles
                    </h1>
                </div>
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
                        <li class="breadcrumb-item active">Inventario</li>
                    </ol>
                </div>
            </div>
        </div>
    </section>
    <!-- /.Opciones -->

    <section class="content">
        <div class="card mt-4" style="width: 40;">
            <div class="card card-outline card-info">
                <div class="card-header text-center" id="nombre_imagen">
                    <div class="widget-user-header bg-light">
                        <div class="widget-user-image">
                            <img src="/Hathor/Recursos/Img/Productos/<?php echo $_GET['img'] ?>" width="60" class="img-bordered-sm img-fluid img-circle">
                        </div>

                        <h3 class="widget-user-username"><?php echo $_GET['producto'] ?></h3>
                    </div>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-sm-6">
                            <div class="card">
                                <div class="card-header">
                                    <h3 class="card-title">Imágenes del producto</h3>
                                </div>
                                <div class="card-body" id="imagenes_producto">
                                        
                                    <div id="carga_3" class="overlay text-center">
                                        <i class="fas fa-5x fa-sync-alt fa-spin"></i>
                                    </div>
                                        
                                </div>
                            </div>
                        </div>

                        <div class="col-sm-6">
                            <div class="card">
                                <div class="card-header">
                                    <h3 class="card-title">Tallas disponibles</h3>
                                </div>
                                <div class="card-body" id="tallas_producto">

                                    <div id="carga_1" class="overlay text-center">
                                        <i class="fas fa-5x fa-sync-alt fa-spin"></i>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-sm-12">
                    <div class="card">
                        <div class="card-header">
                            
                            <h3 class="card-title">
                                <button class="badge" style="background-color: #bfe1e2; color: #2d464c;" title="Crear Producto" type="button" data-bs-toggle="modal" data-bs-target="#modal_crear_caracteristica">
                                    <i class="fas fa-plus-circle"></i>
                                </button>
                                Caracteristicas
                            </h3>
                        </div>
                        <div class="card-body" id="caracteristicas_producto">

                            <div id="carga_2" class="overlay text-center">
                                <i class="fas fa-5x fa-sync-alt fa-spin"></i>
                            </div>
                                    
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

<?php
    include_once $_SERVER["DOCUMENT_ROOT"] . '/Hathor/Vista/Layouts/footer.php';
} else {
    header('Location: /Hathor/');
}
?>

<!-- Funciones-Productos -->
<script src="/Hathor/Vista/Productos/imagenes_tallas.js"></script>