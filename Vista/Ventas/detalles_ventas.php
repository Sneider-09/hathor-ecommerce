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
            <h1>Detalles</h1>
          </div>
          <div class="col-sm-6">
            <ol class="breadcrumb float-sm-right">
              <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
              <li class="breadcrumb-item active">Detalles</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="card">
        <div class="card-body">
          <div class="row">

            <div class="col-sm-12" id="ventas">
              <table id="tab_ventas" class="table table-hover">
                <thead>
                  <tr>
                    <th>Producto Vendido</th>
                    <th>Pares</th>
                    <th>Precio</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
    </section>

<?php
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/Ventas/detalles_ventas.js"></script>