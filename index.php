<?php
  session_start();
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>
  <title>Inicio | Hathor</title>

    <!-- Content Header (Page header) -->
    <section class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1>Inicio</h1>
          </div>
          <div class="col-sm-6">

          </div>
        </div>
      </div><!-- /.container-fluid -->
    </section>

<style>
  .nombre_producto{
    color: #1a2c32
  }
  .nombre_producto:visited{
    color: #1a2c32
  }
  .nombre_producto:focus{
    border-bottom: 1px solid
  }
  .nombre_producto:hover{
    border-bottom: 1px solid
  }
  .nombre_producto:active{
    background: #bfe1e2;
    color: #1a2c32;
  }
</style>

    <section class="content">
      <div class="card">
        <div class="card-header">
          <div class="card-body">
            <!-- Producto -->
            <div id="productos" class="row">
              <!-- <div id="carga_productos" class="overlay">
                <i class="fas fa-3x fa-sync-alt fa-spin"></i>
              </div> -->

            <div id="carga_productos" class="overlay">
              <div class="loader">
                <div></div>
              </div>
            </div>
            <!-- Producto -->
        </div>
      </div>
    </section>

<?php
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Index -->
<script src="/Hathor/index.js"></script>