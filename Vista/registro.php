<?php
  session_start();
  date_default_timezone_set('America/Bogota');
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/png" href="/Hathor/Recursos/Img/logo.png">
  <title>Hathor | Registro</title>

  <!-- Font Awesome -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/all.min.css">
  <!-- Theme style -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/adminlte.min.css">
  <!-- Toastr-Alert -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/toastr.min.css">
  <!-- Sweet-Alert -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/sweetalert2.min.css">
  <!-- Spinner -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/css_spinner.css">
</head>

<!-- Modal-TyC -->
<div class="modal fade" id="terminos" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="card">
        <div class="card-header">
            <h5 class="card-title">Terminos del servicio</h5>
        </div>
        <div class="card-body">
            ...
        </div>
        <div class="card-footer">
            <button type="button" class="btn btn-block" data-dismiss="modal" style="background-color: #3A7680; color: #ddf0f0;">Cerrar</button>
        </div>
      </div>
    </div>
  </div>
</div>
<!-- /.Modal-TyC -->

<body class="hold-transition register-page">
<div class="card mt-4">
  <div class="card card-outline card-info">
    <div class="card-header text-center">
      <img src="/Hathor/Recursos/Img/logo.png" width="50" class="img-bordered-sm img-fluid img-circle"><br>
      <a href="/Hathor/" class="h3"><b>Hathor</b></a>
    </div>
    <div class="card-body">
      <p class="login-box-msg">¡Regístrate!</p>
      <form id="form-registro">
        <div class="container-fluid">
          <div class="row">
            <div class="col-md-6 col-sm-12">
              <div class="form-group mb-3">
                <label for="nombres">Nombres</label>
                <input type="text" name="nombres" class="form-control" id="nombres" placeholder="Tu nombre">
              </div>
            </div>
            <div class="col-md-6 col-sm-12">
              <div class="form-group mb-3">
                <label for="apellidos">Apellidos</label>
                <input type="text" name="apellidos" class="form-control" id="apellidos" placeholder="Tus apellidos">
              </div>
            </div>
            <div class="col-md-12 col-sm-12">
              <div class="form-group mb-3">
                <label for="identificacion">Identificación</label>
                <input type="text" name="identificacion" class="form-control" id="identificacion" placeholder="Número de documento.">
              </div>
            </div>
            <div class="col-md-6 col-sm-12">
              <div class="form-group mb-3">
                <label for="telefono">Teléfono</label>
                <input type="text" name="telefono" class="form-control" id="telefono" placeholder="Ingrese su número de teléfono">
              </div>
            </div>
            <div class="col-md-6 col-sm-12">
              <div class="form-group mb-3">
                <label for="email">Correo</label>
                <input type="text" name="email" class="form-control" id="email" placeholder="Correo electrónico.">
              </div>
            </div>
            <div class="col-md-12 col-sm-12">
              <div class="form-group mb-3">
                <label for="username">Nombre de usuario</label>
                <input type="text" name="username" class="form-control" id="username" placeholder="Crea tu apodo">
              </div>
            </div>
            <div class="col-md-6 col-sm-12">
              <div class="form-group mb-3">
                <label for="pass">Contraseña</label>
                <input type="password" name="pass" class="form-control" id="pass" placeholder="Crea tu contraseña.">
              </div>
            </div>
            <div class="col-md-6 col-sm-12">
              <div class="form-group mb-3">
                <label for="pass_repeat">Confirmación</label>
                <input type="password" name="pass_repeat" class="form-control" id="pass_repeat" placeholder="Confirma tu contraseña.">
              </div>
            </div>
          </div>
        </div>

        <div class="form-group mb-0">
          <div class="custom-control custom-checkbox">
            <input type="checkbox" name="terms" class="custom-control-input custom-control-input-info" id="exampleCheck1">
            <label class="custom-control-label" for="exampleCheck1">Estoy de acuerdo con los <a style="color: #5eabb2;" href="#" data-toggle="modal" data-target="#terminos">términos del servicio</a>.</label>
          </div>
        </div>

        <div class="card-footer text-center">
          <button type="submit" class="btn btn-lg" style="background-color: #3A7680; color: #ddf0f0;">Registrarme</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- jQuery -->
<script src="/Hathor/Recursos/Js/jquery.min.js"></script>
<!-- Bootstrap 4 -->
<script src="/Hathor/Recursos/Js/bootstrap.bundle.min.js"></script>
<!-- AdminLTE App -->
<script src="/Hathor/Recursos/Js/adminlte.min.js"></script>
<!-- Toastr-Alert -->
<script src="/Hathor/Recursos/Js/toastr.min.js"></script>
<!-- jQuery-Validaciones -->
<script src="/Hathor/Recursos/Js/jquery.validate.min.js"></script>
<script src="/Hathor/Recursos/Js/additional-methods.min.js"></script>
<!-- Sweet-Alert -->
<script src="/Hathor/Recursos/Js/sweetalert2.min.js"></script>

<!-- Funciones-Registro -->
<script src="/Hathor/Vista/registro.js"></script> 
</body>
</html>