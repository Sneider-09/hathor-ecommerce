<?php
  session_start();
  date_default_timezone_set('America/Bogota');
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

<!-- Modal-Contratar -->
<div class="modal fade" id="modal_contratar_candidato" role="dialog">
    <div class="modal-dialog modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Contratar</h5>
            </div>
            <div class="modal-body">
                <div class="card card-widget widget-user">
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 id="widget_nombre_candidato" class="widget-user-username"> </h3>
                    </div>
                    <div class="widget-user-image">
                        <img id="widget_avatar_candidato" class="img-circle elevation-2" src="" alt="Avatar Candidato">
                    </div>
                </div>

                <form id="form-contratar" enctype="multipart/form-data">
                  <input id="id_candidato" type="hidden" name="id_candidato">
                  <div class="form-group">
                    <div class="form-group mb-3">
                      <label for="cargo_candidato">Cargo</label>
                      <select id="cargo_candidato" name="cargo_candidato" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%"></select>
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
<!-- /.Modal-Contratar -->

  <title>Contratar | Hathor</title>

  <section class="content">
        <div class="card mt-4" style="width: 40;">
            <div class="card card-outline card-info">
                
            <section class="content">
                <div class="container-fluid">
                    <h2 class="text-center display-4">Buscar</h2>
                    <div class="row">
                        <div class="col-md-8 offset-md-2">
                            <form id="form_busqueda_candidato">
                                <div class="input-group">
                                    <input type="search" class="form-control form-control-lg" placeholder="Ingrese el correo del usuario" id="buscar_usuario_email">
                                    <div class="input-group-append">
                                        <button type="submit" class="btn btn-lg btn-default">
                                            <i class="fa fa-search"></i>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

                <div class="card-body">
                    <div class="row">
                        <div class="col-sm-12">
                            <div class="card">
                                <div class="card-header">
                                    <h3 class="card-title">Información del candidato</h3>
                                </div>

                                <div class="card-body" id="informacion_usuario">
                                            
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

<?php
  include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/footer.php'
?>

<!-- Funciones-Favoritos -->
<script src="/Hathor/Vista/Empleados/contratar.js"></script>