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
  <title>Hathor</title>

  <!-- Font Awesome -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/all.min.css">
  <!-- Theme style -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/adminlte.min.css">
  <!-- Toastr-Alert -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/toastr.min.css">
  <!-- Sweet-Alert -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/sweetalert2.min.css">
</head>



<body class="hold-transition register-page">
<section class="content">
      <div class="error-page">
        <h2 class="headline text-danger"> 
          <div class="image">
            <img id="avatar_menu" src="/Hathor/Recursos/Img/error.png" width="150px" class="img-circle elevation-2" alt="User Image">
          </div>
        </h2>

        <div class="error-content">
          <h3><i class="fas fa-exclamation-triangle text-danger"></i> Su contraseña se ha actualizado recientemente.</h3>

          <p>
            Puede solicitar un nuevo cambio de contraseña a traves del boton <strong><a class="text-danger" href="/Hathor/Vista/RecuperarContrasena/olvidar_contrasena.php">Olvidé mi contraseña</a></strong>
            o intente <strong><a class="text-danger" href="/Hathor/Vista/login.php">iniciar sesión</a></strong> nuevamente.
          </p>
        </div>
        <!-- /.error-content -->
      </div>
      <!-- /.error-page -->
    </section>
</body>
</html>