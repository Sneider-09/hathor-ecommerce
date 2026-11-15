<?php
    session_start();
    date_default_timezone_set('America/Bogota');
    include_once $_SERVER["DOCUMENT_ROOT"].'/Hathor/Vista/Layouts/header.php'
?>

<!-- Modal-CambiarContrasena -->
<div class="modal fade" id="modal_cambiar_contrasena" role="dialog">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Cambiar contraseña</h5>
      </div>
      <div class="modal-body">
        <form id="form-contrasena">
          <div class="form-group">
            <div class="form-group mb-3">
              <label for="contrasena_actual">Contraseña actual</label>
              <input type="password" name="contrasena_actual" class="form-control" id="contrasena_actual" placeholder="¿Cuál es tu contraseña?">
            </div>
          </div>

            <div class="form-group mb-3">
              <label for="contrasena_nueva">Contraseña nueva</label>
              <input type="password" name="contrasena_nueva" class="form-control" id="contrasena_nueva" placeholder="Crea una nueva contraseña.">
            </div>

            <div class="form-group mb-3">
              <label for="confirmar_contraseña">Confirmación</label>
              <input type="password" name="confirmar_contraseña" class="form-control" id="confirmar_contraseña" placeholder="Confirma tu nueva contraseña.">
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
<!-- /.Modal-CambiarContrasena -->

<!-- Modal-EditarDatos -->
<div class="modal fade" id="modal_editar_datos" role="dialog">
  <div class="modal-dialog modal-dialog-scrollable">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Editar mis datos</h5>
      </div>
      <div class="modal-body">
        <form id="form-datos" enctype="multipart/form-data">
          <div class="form-group">
            <div class="form-group mb-3">
              <label for="editar_nombres">Nombres</label>
              <input type="text" name="editar_nombres" class="form-control" id="editar_nombres" placeholder="Tu nombre">
            </div>

            <div class="form-group mb-3">
              <label for="editar_apellidos">Apellidos</label>
              <input type="text" name="editar_apellidos" class="form-control" id="editar_apellidos" placeholder="Tus apellidos">
            </div>

            <div class="form-group mb-3">
              <label for="editar_identificacion">Identificación</label>
              <input type="text" name="editar_identificacion" class="form-control" id="editar_identificacion" placeholder="Número de documento.">
            </div>

            <div class="form-group mb-3">
              <label for="editar_telefono">Teléfono</label>
              <input type="text" name="editar_telefono" class="form-control" id="editar_telefono" placeholder="Número de teléfono.">
            </div>

            <div class="form-group mb-3">
              <label for="editar_email">Correo</label>
              <input type="text" name="editar_email" class="form-control" id="editar_email" placeholder="Correo electrónico.">
            </div>

            <div class="form-group">
              <label for="exampleInputFile">Avatar</label>
              <div class="input-group">
                <div class="custom-file">
                  <input type="file" class="custom-file-input" name="editar_avatar" id="editar_avatar" lang="es">
                  <label class="custom-file-label" for="exampleInputFile">Selecciona tu avatar</label>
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
<!-- /.Modal-EditarDatos -->

<!-- Modal-Direcciones -->
<div class="modal fade" id="modal_direcciones" role="dialog">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Agregar nueva dirección</h5>
      </div>
      <div class="modal-body">
        <form id="form-direccion">
          <div class="form-group">
            <label>Departamento: </label>
            <select id="departamento" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
          </div>
          <div class="form-group">
            <label>Municipio: </label>
            <select id="municipio" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
          </div>
          <div class="form-group">
            <label>Direccion: </label>
            <input id="direccion" class="form-control" placeholder="¿Dónde recibiras tu compra?" required></input>
          </div>   
          <div class="form-group">
            <label>Referencia (opcional): </label>
            <input id="referencia" class="form-control" placeholder="Indica como encontrar tu dirección."></input>
          </div> 
          
          <div class="modal-footer">
            <button type="button" class="btn" style="background-color: #ddf0f0; color: #1a2c32;" data-bs-dismiss="modal">Cerrar</button>
            <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Crear</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
<!-- /.Modal-Direcciones -->

<!-- Modal-FechaCumpleaños -->
<div class="modal fade" id="modal_fecha_cumple" role="dialog">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Fecha de Cumpleaños</h5>
      </div>
      <div class="modal-body">
        <form id="form-cumple">

            <div class="form-group">
              <label>Fecha:</label>
              <input type="text" class="form-control input-group date" id="fecha_cumple" name="fecha_cumple" data-toggle="datetimepicker" data-target="#fecha_cumple" placeholder="mm/dd/yyyy"/>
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
<!-- /.Modal-FechaCumpleaños -->

  <title>Mi perfil | Hathor</title>

    <section class="content">
      <div class="container-fluid">
        <div class="row">
          <div class="col-md-3">
            <div class="position-sticky" style="top: 50px; z-index: 1020;">
              <!-- Perfil -->
              <div id="card_usuario" class="card card-widget widget-user">
                <!-- CODIGO DINAMICO -->
                <div class="card">
                  <div class="card-body">
                    <div id="carga_3" class="overlay">
                      <i class="fas fa-2x fa-sync-alt fa-spin"></i>
                    </div>
                  </div>
                </div>
              </div>
              <!-- /.Perfil -->

              <!-- Tarjeta de presentacion -->
              <div id="card_datos_personales" class="card card-light d-flex flex-fill">
                <!-- CODIGO DINAMICO -->
                <div class="card">
                  <div class="card-body">
                    <div id="carga_4" class="overlay">
                      <i class="fas fa-2x fa-sync-alt fa-spin"></i>
                    </div>
                  </div>
                </div>
              </div>
              <!-- /.Tarjeta de presentacion -->

            </div>
          </div>

          <div class="col-md-9">
            <div class="card">
              <div class="card-header p-2">
                <ul class="nav nav-pills">
                  <li class="nav-item "><a class="nav-link active" href="#timeline" data-toggle="tab" style="color:#1a2c32;">Historial</a></li>
                  <li id="btn_mis_compras" class="nav-item"><a class="nav-link" href="#mis_compras" data-toggle="tab" style="color:#1a2c32;">Mis compras</a></li>
                </ul>
              </div>
              <div class="card-body">
                <div class="tab-content">
                  <!-- Historial -->
                  <div class="active tab-pane" id="timeline">
                    <div id="historiales" class="timeline timeline-inverse">
                      <!-- CODIGO DINAMICO -->
                      <div id="carga_6" class="overlay">
                        <i class="fas fa-2x fa-sync-alt fa-spin"></i>
                      </div>
                    </div>
                  </div>
                  <!-- Historial -->

                  <!-- Compras -->
                  <div class="tab-pane" id="mis_compras">
                    <div id="compras" class="timeline timeline-inverse">
                      <!-- CODIGO DINAMICO -->
                      <div id="carga_7" class="overlay">
                        <i class="fas fa-2x fa-sync-alt fa-spin"></i>
                      </div>
                    </div>
                  </div>
                  <!-- Compras -->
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


</script>

<!-- Funciones-Perfil -->
<script src="/Hathor/Vista/mi_perfil.js"></script>