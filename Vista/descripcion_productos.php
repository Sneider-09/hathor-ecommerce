
<?php
session_start();
if (!empty($_GET['id']) && $_GET['producto']) {
    
    $_SESSION['confirmar-producto'] = $_GET['id'];
    //echo $_SESSION['confirmar-producto'];
    if (!empty($_GET['noti'])) {
        $_SESSION['noti'] = $_GET['noti'];
    }

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

    <title><?php echo $_GET['producto'] ?> | Hathor</title>

    <style>
        .seleccionar_talla.seleccionada {
            background-color: #bfe1e2;
            color: #3A7680;
        }
    </style>
    <!-- Modal-SeleccionarTallas -->
    <div class="modal fade" id="agregar_tallas_carrito" role="dialog">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Agregar al Carrito</h5>
                </div>
                <div class="modal-body">
                    <form id="tallasForm">

                        <div class="row clon" id="campos_originales">
                            <div class="form-group col-6">
                                <div class="form-group mb-3">
                                    <label for="talla_elegida">Talla</label>
                                    <select id="talla_elegida" name="talla_elegida" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                                </div>
                            </div>

                            <div class="form-group col-6">
                                <div class="form-group mb-3">
                                    <label for="cantidad_elegida">Cantidad</label>
                                    <select id="cantidad_elegida" name="cantidad_elegida" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                                </div>
                            </div>
                        </div>

                    </form>
                </div>

                <div class="card-footer">
                    <button id="agregar_campos" class="btn btn-block" style="background-color: #3A7680; color: #ddf0f0;">Agregar otra talla</button>
                </div>

                <div class="modal-footer">
                        <button type="button" class="btn" style="background-color: #ddf0f0; color: #1a2c32;" data-bs-dismiss="modal">Cerrar</button>
                        <button type="submit" class="agregar_carrito btn" style="background-color: #3A7680; color: #ddf0f0;">Agregar a mi carrito</button>
                    </div>
            </div>
        </div>
    </div>
    <!-- /.Modal-SeleccionarTallas -->

    <!-- Content Header (Page header) -->
    <section class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h1><?php echo $_GET['producto'] ?></h1>
                </div>
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="/Hathor/" style="color: #3A7680;">Inicio</a></li>
                        <li class="breadcrumb-item active"><?php echo $_GET['producto'] ?></li>
                    </ol>
                </div>
            </div>
        </div><!-- /.container-fluid -->
    </section>

    <!-- Main content -->
    <section class="content">
        <!-- Default box -->
        <div class="card card-solid">
            <div class="card-body">
                <div class="row">
                    <!-- Imagenes -->
                    <div id="imagenes" class="col-md-6">
                        <!-- CODIGO DINAMICO -->
                        <div id="carga_3" class="overlay text-center">
                            <div class="loadingio-spinner-spinner-977el9wwy2v"><div class="ldio-4j5ay0xf86g">
                                <div>
                                    </div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- /.Imagenes -->

                    <div class="col-md-6">
                        <h3 id="producto" class="my-3"> </h3>
                        <span id="marca"> </span></br>
                        <span id="sku"> </span>

                        <!-- Información de precios -->
                        <div id="precio">
                            <!-- CODIGO DINAMICO -->
                        </div>
                        <!-- /.Información de precios -->
                        <hr>

                        <!-- Tallas disponibles -->
                        <div class="card card-light">
                            <div class="card-header">
                                <h3 class="card-title">Elija una talla para agregarla al carrito</h3>
                            </div>
                            <div class="card-body" id="tallas_producto">
                                <!-- CODIGO DINAMICO -->
                            </div>
                        </div>
                        <!-- /.Tallas disponibles -->

                        <!-- Botones-->
                        <div id="agregar_carrito" class="mt-4">
                            <!-- CODIGO DINAMICO -->
                        </div>
                        <!-- /.Botones-->
                        
                        <div id="tienda" class="bg-ligth py-2 px-3 mt-4 border">
                            <!-- CODIGO DINAMICO -->
                        </div>

                    </div>
                </div>

                <div class="row mt-4">
                    <nav class="w-100">
                        <div class="nav nav-tabs" id="product-tab" role="tablist">
                            <ul class="nav nav-pills">
                                <li class="nav-item"> <a class="nav-item nav-link active" style="color:#1a2c32;" id="producto-carac-tab" data-toggle="tab" href="#producto-carac" role="tab" aria-controls="producto-carac" aria-selected="true">Caracteristicas</a></li>
                                <li class="nav-item"><a class="nav-item nav-link" style="color:#1a2c32;" id="producto-coment-tab" data-toggle="tab" href="#producto-coment" role="tab" aria-controls="producto-coment" aria-selected="false">Comentarios</a></li>
                                <li class="nav-item"><a class="nav-item nav-link" style="color:#1a2c32;" id="producto-preg-tab" data-toggle="tab" href="#producto-preg" role="tab" aria-controls="producto-preg" aria-selected="false">Preguntas</a></li>
                            </ul>
                        </div>
                    </nav>
                    <div class="tab-content p-3" id="nav-tabContent">
                        <div class="tab-pane fade show active" id="producto-carac" role="tabpanel" aria-labelledby="producto-carac-tab">
                            <!-- CODIGO DINAMICO CARACTERISTICAS -->
                        </div>
                        <div class="tab-pane fade" id="producto-coment" role="tabpanel" aria-labelledby="producto-coment-tab">
                            <div id="comentarios" class="card-footer card-comments">
                                <!-- CODIGO DINAMICO COMENTARIOS -->
                            </div>
                        </div>

                        <div class="tab-pane fade" id="producto-preg" role="tabpanel" aria-labelledby="producto-preg-tab">
                            <!-- CODIGO DINAMICO PREGUNTAS -->
                        </div>
                    </div>
                </div>
            </div>
            <!-- /.card-body -->
        </div>
        <!-- /.card -->
    </section>

<?php
    include_once $_SERVER["DOCUMENT_ROOT"] . '/Hathor/Vista/Layouts/footer.php';
} else {
    header('Location: /Hathor/');
}
?>

<script>
</script>
<!-- Funciones-Productos -->
<script src="/Hathor/Vista/descripcion_productos.js"></script>