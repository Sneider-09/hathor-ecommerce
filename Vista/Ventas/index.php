<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

  <title>Ventas | Hathor</title>

    <!-- Content Header (Page header) -->
    <section class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1>Ventas</h1>
          </div>
          <div class="col-sm-6">
            <ol class="breadcrumb float-sm-right">
              <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
              <li class="breadcrumb-item active">Ventas</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="card">
        <div class="card-body">
          <div class="row">

            <div class="col-lg-4 col-6">
              <div class="small-box" style="background-color: #bfe1e2; color: #1a2c32;">
                <div class="inner">
                  <h3 id="total_ventas"> </h3>
                  <p>Ventas Totales</p>
                </div>

                <div class="icon">
                  <i class="fas fa-handshake" style="color: #5eabb2;"></i>
                </div>

                <a href="/Hathor/Vista/Ventas/detalles_ventas.php" class="small-box-footer" style="background-color: #5eabb2; color: #F2F9F9;" id="btn_ventas">Ventas <i class="fas fa-arrow-circle-right"></i></a>
              </div>
            </div>

            <div class="col-lg-4 col-6">
              <div class="small-box" style="background-color: #bfe1e2; color: #1a2c32;">
                <div class="inner">
                  <h3 id="total_clientes"> </h3>

                  <p>Clientes</p>
                </div>
                <div class="icon">
                  <i class="fas fa-users" style="color: #5eabb2;"></i>
                </div>
                <a href="/Hathor/Vista/Ventas/mis_clientes.php" class="small-box-footer" style="background-color: #5eabb2; color: #F2F9F9;">Mis clientes <i class="fas fa-arrow-circle-right"></i></a>
              </div>
            </div>

            <div class="col-lg-4 col-6">
              <div class="small-box" style="background-color: #bfe1e2; color: #1a2c32;">
                <div class="inner">
                  <h3 id="total_productos"></h3>

                  <p>Productos</p>
                </div>
                <div class="icon">
                  <i class="fas fa-boxes-stacked" style="color: #5eabb2;"></i>
                </div>
                <a href="/Hathor/Vista/Ventas/productos.php" class="small-box-footer" style="background-color: #5eabb2; color: #F2F9F9;">Más detalles <i class="fas fa-arrow-circle-right"></i></a>
              </div>
            </div>

          </div>
        </div>

        <section class="content">
          <div class="container-fluid">
            <div class="row">
              <div class="col-md-12">
                <!-- AREA CHART -->
                <div class="card card-info">
                  <div class="card-header">
                    <h3 class="card-title">Comportamiento de ventas</h3>

                    <div class="card-tools">
                      <button type="button" class="btn btn-tool" data-card-widget="collapse">
                        <i class="fas fa-minus"></i>
                      </button>
                    </div>
                  </div>
                  <div class="card-body" style="display: block;">
                    <div class="chart"><div class="chartjs-size-monitor"><div class="chartjs-size-monitor-expand"><div class=""></div></div><div class="chartjs-size-monitor-shrink"><div class=""></div></div></div>
                    <canvas id="areaChart" style="min-height: 250px; height: 250px; max-height: 250px; max-width: 100%; display: block; width: 428px;" width="428" height="250" class="chartjs-render-monitor"></canvas>
                  </div>
                </div>
                <!-- /.card-body -->
              </div>
            </div>
        </section>
      </div>
    </section>

<?php
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/Ventas/index.js"></script>