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

<title>Pedidos | Hathor</title>

<section class="content">
    <div class="card">
        <!-- TAB -->
        <div class="card-header p-2">
            <ul class="nav nav-pills">
                <li class="nav-item"><a class="nav-link active" href="#tab_pedidos" data-toggle="tab" style="color:#1a2c32;">Pedidos</a></li>
                <li class="nav-item"><a class="nav-link" href="#tab_bodega" data-toggle="tab" style="color:#1a2c32;">Entregados</a></li>
            </ul>
        </div>
        <div class="card-body">
            <div class="tab-content">
                <!-- PEDIDOS PENDIENTES -->
                <div class="tab-pane active" id="tab_pedidos">
                    <table id="pedidos_pendientes" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Pedidos Pendientes</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.PEDIDOS PENDIENTES  -->

                <!-- PEDIDOS ENTREGADOS -->
                <div class="tab-pane" id="tab_bodega">
                    <table id="pedidos_entregados" class="table table-hover">
                        <thead style="background-color: #5eabb2; color: #F2F9F9;">
                            <tr>
                                <th>Pedidos Entregados</th>
                            </tr>
                        </thead>
                        <tbody>

                        </tbody>
                    </table>
                </div>
                <!-- /.PEDIDOS ENTREGADOS -->
            </div>
        </div>
        <!-- /.TAB -->
    </div>
</section>

<?php
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/pedidos.js"></script>