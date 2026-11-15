<?php
if (!empty($_GET['id']) && $_GET['producto']) {
    session_start();
    date_default_timezone_set('America/Bogota');
    $_SESSION['id_producto'] = $_GET['id'];

    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

    <title><?php echo $_GET['producto'] ?> | Hathor</title>

    <!-- Opciones-->
    <section class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h1>
                        <i class="nav-icon fas fa-cash-register"></i>
                        Vender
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
        <div class="card mt-4" style="width: 40;">
            <div class="card card-outline card-info">
                <div class="card-header text-center" id="nombre_imagen">
                    
                </div>
                <div class="card-body">
                    <form id="form-vender">
                        <div class="container-fluid">
                            <div class="form-group mb-3">
                                <label for="precio">Precio</label>
                                <input type="text" name="precio" class="form-control" id="precio" placeholder="¿Cuánto cuesta tu producto?">
                            </div>

                            <div class="form-group mb-3">
                                <label for="descuento">Descuento (0% - 100%)</label>
                                <input type="text" name="descuento" class="form-control" id="descuento" placeholder="¿Que porcentaje tiene de descuento?">
                            </div>

                            <div class="form-group mb-3">
                                <label for="garantia">Garantia</label>
                                <input type="text" name="garantia" class="form-control" id="garantia" placeholder="¿Cuánto tiempo de garantia ofreces?">
                            </div>

                            <div class="form-group mb-3">
                                <label for="categoria">Categoria</label>
                                <select id="categoria" name="categoria" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                            </div>

                            <div class="form-group mb-3">
                                <label for="subcategoria">Subategoria</label>
                                <select id="subcategoria" name="subcategoria" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                            </div>
                        </div>

                        <div class="card-footer text-center">
                            <button type="submit" class="btn btn-lg" style="background-color: #3A7680; color: #ddf0f0;">Poner en venta</button>
                        </div>

                    </form>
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
<script src="/Hathor/Vista/Productos/vender.js"></script>