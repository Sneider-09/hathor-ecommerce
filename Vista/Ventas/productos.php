<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

  <title>Participaciones | Hathor</title>

    <!-- Content Header (Page header) -->
    <section class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1>Productos</h1>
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

    <section class="content">
      <div class="container-fluid">
        <div class="row">
          <div class="col-md-12">
            <div class="card card-info">
              <div class="card-header">
                <h3 class="card-title">Facturación</h3>

                <div class="card-tools">
                  <button type="button" class="btn btn-tool" data-card-widget="collapse">
                    <i class="fas fa-minus"></i>
                  </button>
                  <button type="button" class="btn btn-tool" data-card-widget="remove">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
              </div>
              <div class="card-body" style="display: block;"><div class="chartjs-size-monitor"><div class="chartjs-size-monitor-expand"><div class=""></div></div><div class="chartjs-size-monitor-shrink"><div class=""></div></div></div>
                <canvas id="pieChartIngresos" style="min-height: 250px; height: 250px; max-height: 250px; max-width: 100%; display: block; width: 508px;" width="508" height="250" class="chartjs-render-monitor"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="content" id="producto_destacado">

    </section>

    <section class="content" id="producto_ingresos">

    </section>

    <section class="content">
        <div class="card">
            <div class="card-body">
                <table id="tabla_participaciones" class="table table-hover">
                    <thead>
                        <tr>
                            <th>Ingresos de todos los productos</th>
                        </tr>
                    </thead>
                    <tbody>
                         
                    </tbody>
                </table>
            </div>
        </div>
    </section>

<?php
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/Ventas/productos.js"></script>