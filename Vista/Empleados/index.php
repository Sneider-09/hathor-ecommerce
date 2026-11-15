<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

<!-- Modal-CambiarCargo -->
<div class="modal fade" id="modal_administrar_empleado" role="dialog">
    <div class="modal-dialog modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Administrar Empleado</h5>
            </div>
            <div class="modal-body">
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 id="widget_nombre_empleado" class="widget-user-username"> </h3>
                        <h5 id="widget_cargo_empleado" class="widget-user-desc"> </h5>
                    </div>
                    <div class="widget-user-image">
                        <img id="widget_avatar_empleado" class="img-circle elevation-2" src="" alt="Avatar Usuario">
                    </div>
                </div>

                <form id="form-cambiar_cargo" enctype="multipart/form-data">
                  <input id="id_empleado_administrar" type="hidden" name="id_empleado_administrar">
                  <input id="imagen_tienda" type="hidden" name="imagen_tienda">
                  <div class="form-group">
                    <div class="form-group mb-3">
                      <label for="cargo">Cargos</label>
                      <select id="cargo" name="cargo" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%"></select>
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
<!-- /.Modal-CambiarCargo -->

  <title>Empleados | Hathor</title>

<!-- Opciones-->
<section class="content-header">
    <div class="container-fluid">
        <div class="row mb-2">
            <div class="col-sm-6">
                <h1 id="btn_administrador">
                <a class="btn" style="background-color: #3A7680; color: #bfe1e2;" href="/Hathor/Vista/Empleados/contratar.php" type="button" title="Contratar empleado">
                  <i class="fas fa-plus-circle"></i>
                </a>
                    Empleados
                </h1>
            </div>
            <div class="col-sm-6">
                <ol class="breadcrumb float-sm-right">
                    <li class="breadcrumb-item"><a style="color: #3A7680;" href="/Hathor/">Inicio</a></li>
                    <li class="breadcrumb-item active">Empleados</li>
                </ol>
            </div>
        </div>
    </div>
</section>
<!-- /.Opciones -->

    <section class="content">
        <div class="card">
            <div class="card-body">
                <table id="tabla_empleados" class="table table-hover">
                    <thead style="background-color: #5eabb2; color: #F2F9F9;">
                        <tr>
                            <th>Mis Empleados</th>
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
<script src="/Hathor/Vista/Empleados/index.js"></script>