<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

<style>
  .custom-file-input ~ .custom-file-label::after {
    content: "Buscar";
  }

</style>

<!-- Modal-Pagar -->
<div class="modal fade" id="modal_pagar_articulo" role="dialog">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Pagar</h5>
            </div>
            <div class="modal-body">
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 id="widget_tienda" class="widget-user-username"> </h3>
                        <h5 id="widget_dirección" class="widget-user-desc"> </h5>
                    </div>
                    <div class="widget-user-image">
                        <img id="widget_imagen" class="img-circle elevation-2" src="" alt="Tienda">
                    </div>
                    <div class="card-footer">
                            <div class="row">
                                <div class="col-sm-4 border-right">
                                    <div class="description-block">
                                        <h5 id="widget_subtotal" class="description-header"></h5>
                                        <span class="description-text">Subtotal</span>
                                    </div>
                                </div>
                                <div class="col-sm-4">
                                    <div class="description-block">
                                        <h5 id="widget_iva" class="description-header"></h5>
                                        <span class="description-text">IVA</span>
                                    </div>
                                </div>
                                <div class="col-sm-4">
                                    <div class="description-block">
                                        <h5 id="widget_total" class="description-header"></h5>
                                        <span class="description-text">ToTal</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>

                <form id="form-pagar" enctype="multipart/form-data">
                  <div class="form-group">
                    <div class="form-group">
                      <label for="exampleInputFile">Comprobante</label>
                      <div class="input-group">
                        <div class="custom-file">
                          <input type="file" class="custom-file-input" name="img_comprobante" id="img_comprobante" lang="es">
                          <label class="custom-file-label" for="exampleInputFile">Cargue el comprobante de pago</label>
                        </div>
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
<!-- /.Modal-Pagar -->

  <title>Carrito | Hathor</title>

    <!-- Content Header (Page header) -->
    <section class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1>Carrito de compras</h1>
          </div>
          <div class="col-sm-6">
            <ol class="breadcrumb float-sm-right">
              <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
              <li class="breadcrumb-item active">Carrito de compras</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="content">
    <div class="card">
        <!-- TAB -->
        <div class="card-header p-2">
            <ul class="nav nav-pills">
                <li class="nav-item"><a class="nav-link active" href="#tab_carrito" data-toggle="tab" style="color:#1a2c32;">Carrito</a></li>
                <li class="nav-item"><a class="nav-link" href="#tab_pagados" data-toggle="tab" style="color:#1a2c32;">Pagados</a></li>
            </ul>
        </div>
        <div class="card-body">
            <div class="tab-content">
                <!-- CARRITO -->
                <div class="tab-pane active" id="tab_carrito">
                    <table id="car" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Mi carrito de compras</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>

                    <section id="metodos_pago" class="card-footer content">
                      <div id="carga_total" class="overlay">
                        <div class="loader">
                          <div></div>
                        </div>
                      </div>
                    </section>
                </div>
                <!-- /.CARRITO  -->

                <!-- PAGADOS -->
                <div class="tab-pane" id="tab_pagados">
                  <table id="pag" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Mis compras</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.PAGADOS-->
            </div>
        </div>
        <!-- /.TAB -->
    </div>
</section>

<?php
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/carrito.js"></script>