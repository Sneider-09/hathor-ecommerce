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
  <title>Hathor | Iniciar sesión</title>

  <!-- Font Awesome -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/all.min.css">
  <!-- Theme style -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/adminlte.min.css">
  <!-- Toastr-Alert -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/toastr.min.css">
  <!-- SweetAlert2 -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/sweetalert2.min.css">
  <!-- Spinner -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/css_spinner.css">
</head>

<body class="hold-transition login-page">
<div class="login-box">
  <div class="card card-outline card-info">
    <div class="card-header text-center">
      <img src="/Hathor/Recursos/Img/logo.png" width="50" class="img-bordered-sm img-fluid img-circle"><br>
      <a href="/Hathor/" class="h1"><b>Hathor</b></a>
    </div>
    <div class="card-body">
      <p class="login-box-msg">Inicia Sesión</p>

      <form id="form-inicio-sesion">
        <!-- Nombre usuario -->
        <div class="input-group mb-3">
          <input id="user" type="text" class="form-control" placeholder="Ingresa tu nombre de usuario." required>
          <div class="input-group-append">
            <div class="input-group-text">
              <span class="fa-solid fa-user-tie"></span>
            </div>
          </div>
        </div>
        <!-- /.Nombre usuario -->

        <!-- Contraseña -->
        <div class="input-group mb-3">
          <input id="pass" type="password" class="form-control" placeholder="Ingresa tu contraseña." required>
          <div class="input-group-append">
            <div class="input-group-text">
              <span class="fas fa-lock"></span>
            </div>
          </div>
        </div>
        <!-- /.Contraseña -->

        <div class="social-auth-links text-center mt-2 mb-3">
            <button type="submit" href="#" class="btn btn-block" style="background-color: #3A7680; color: #ddf0f0;">
                Ingresar
            </button>
        </div>
      </form>

      <!-- Opciones -->
      <label class="mb-1">
        <a href="/Hathor/Vista/RecuperarContrasena/olvidar_contrasena.php" class="text-center" style="color: #3A7680;">Olvidé mi contraseña</a>
      </label>
      <br>
      <label class="mb-0">
        <a href="/Hathor/Vista/registro.php" class="text-center" style="color: #3A7680;">Regístrate!</a>
      </label>
      <!-- /.Opciones -->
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
<!-- SweetAlert2 -->
<script src="/Hathor/Recursos/Js/sweetalert2.min.js"></script>
<!-- Funciones-Login -->
<script src="/Hathor/Vista/login.js"></script>
</body>
</html>
