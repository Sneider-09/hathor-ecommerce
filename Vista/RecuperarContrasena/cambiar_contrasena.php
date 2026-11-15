<?php
if (!empty($_GET['id']) && !empty($_GET['token'])) {
    session_start();
    $_SESSION['confirmar-id'] = $_GET['id'];
    $_SESSION['confirmar-token'] = $_GET['token'];
    //echo $_SESSION['confirmar-producto'];
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/png" href="/Hathor/Recursos/Img/logo.png">
  <title>Hathor | Recuperar Contraseña</title>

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

<body class="hold-transition login-page">
<div class="login-box">
  <div class="card card-outline card-info">
    <div class="card-header text-center">
      <img src="/Hathor/Recursos/Img/logo.png" width="50" class="img-bordered-sm img-fluid img-circle"><br>
      <a href="/Hathor/" class="h1"><b>Hathor</b></a>
    </div>
    <div class="card-body">
      <p class="login-box-msg">Cambiar contraseña</p>

      <form id="form-nueva_contrasena">
        <div class="form-group mb-3">
          <label for="contrasena_nueva">Contraseña nueva</label>
          <input type="password" name="contrasena_nueva" class="form-control" id="contrasena_nueva" placeholder="Crea una nueva contraseña.">
        </div>

        <div class="form-group mb-3">
          <label for="confirmar_contraseña">Confirmar contraseña</label>
          <input type="password" name="confirmar_contraseña" class="form-control" id="confirmar_contraseña" placeholder="Confirma tu nueva contraseña.">
        </div>

        <div class="social-auth-links text-center mt-2 mb-3">
          <button type="submit" href="#" class="btn btn-block" style="background-color: #3A7680; color: #ddf0f0;">
            Guardar
        </button>
        </div>
      </form>
    </div>
  </div>
</div>

<?php
    
} else {
    header('Location: /Hathor/');
}
?>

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
<script src="/Hathor/Vista/RecuperarContrasena/cambiar_contrasena.js"></script> 
</body>
</html>