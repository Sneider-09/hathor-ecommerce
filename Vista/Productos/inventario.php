<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

<!-- Modal-EditarVenta -->
<div class="modal fade" id="modal_editar_venta" role="dialog">
    <div class="modal-dialog modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Editar Producto</h5>
            </div>
            <div class="modal-body">
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 id="widget_nombre_producto" class="widget-user-username"> </h3>
                    </div>
                    <div class="widget-user-image">
                        <img id="widget_imagen_producto" class="img-circle elevation-2" src="" alt="Imagen Producto">
                    </div>
                </div>

                <form id="form-editar_venta">
                    <input id="id_venta_editar" type="hidden" name="id_venta_editar">
                    <input id="producto_subcategoria" type="hidden" name="producto_subcategoria">
                        <div class="container-fluid">
                            <div class="form-group mb-3">
                                <label for="venta_precio">Precio</label>
                                <input type="text" name="venta_precio" class="form-control" id="venta_precio" placeholder="¿Cuánto cuesta tu producto?">
                            </div>

                            <div class="form-group mb-3">
                                <label for="venta_descuento">Descuento (0% - 100%)</label>
                                <input type="text" name="venta_descuento" class="form-control" id="venta_descuento" placeholder="¿Que porcentaje tiene de descuento?">
                            </div>

                            <div class="form-group mb-3">
                                <label for="venta_garantia">Garantia</label>
                                <input type="text" name="venta_garantia" class="form-control" id="venta_garantia" placeholder="¿Cuánto tiempo de garantia ofreces?">
                            </div>

                            <div class="form-group mb-3">
                                <label for="venta_categoria">Categoria</label>
                                <select id="venta_categoria" name="venta_categoria" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                            </div>

                            <div class="form-group mb-3">
                                <label for="venta_subcategoria">Subategoria</label>
                                <select id="venta_subcategoria" name="venta_subcategoria" class="form-control select2-info" data-dropdown-css-class="select2-info" class="form-control" style="width: 100%" required></select>
                            </div>
                        </div>

                        <div class="card-footer text-center">
                            <button type="button" class="btn" style="background-color: #ddf0f0; color: #1a2c32;" data-bs-dismiss="modal">Cerrar</button>
                            <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Actualizar</button>
                        </div>

                    </form>
            </div>
        </div>
    </div>
</div>
<!-- /.Modal-EditarVenta -->

<title>Inventario | Hathor</title>

<section class="content">
    <div class="card">
        <!-- TAB -->
        <div class="card-header p-2">
            <ul class="nav nav-pills">
                <li class="nav-item"><a class="nav-link active" href="#tab_venta" data-toggle="tab" style="color:#1a2c32;">En venta</a></li>
                <li class="nav-item"><a class="nav-link" href="#tab_retirados" data-toggle="tab" style="color:#1a2c32;">Retirados</a></li>
                <li class="nav-item"><a class="nav-link" href="#tab_bodega" data-toggle="tab" style="color:#1a2c32;">Bodega</a></li>
                <li class="nav-item"><a class="nav-link" href="#tab_marcas_trabajadas" data-toggle="tab" style="color:#1a2c32;">Marcas</a></li>
            </ul>
        </div>
        <div class="card-body">
            <div class="tab-content">
                <!-- PRODUCTOS EN VENTA -->
                <div class="tab-pane active" id="tab_venta">
                    <table id="productos_en_venta" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Productos en Venta</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.PRODUCTOS EN VENTA -->

                <!-- PRODUCTOS VENDIDOS ANTES -->
                <div class="tab-pane" id="tab_retirados">
                    <table id="productos_retirados" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Productos en Retirados</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.PRODUCTOS VENDIDOS ANTES -->

                <!-- PRODUCTOS EN BODEGA -->
                <div class="tab-pane" id="tab_bodega">
                    <table id="productos_en_bodega" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Productos en Bodega</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.PRODUCTOS EN BODEGA -->

                <!-- MARCAS -->
                <div class="tab-pane" id="tab_marcas_trabajadas">
                    <table id="marcas_trabajadas" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Marcas Trabajadas</th>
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
<script src="/Hathor/Vista/Productos/inventario.js"></script>