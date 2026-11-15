<?php
if (!empty($_GET['email']) && $_GET['hash']){
    session_start();
    $_SESSION['confirmar-email'] = $_GET['email'];
    //echo $_SESSION['confirmar-email'];
    $_SESSION['confirmar-hash'] = $_GET['hash'];
    //echo $_SESSION['confirmar-hash'];
  
?>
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
  
  <link rel="icon" type="image/png" href="/Hathor/Recursos/Img/logo.png">
  <title>Verificación | Hathor</title>

    <!-- Main content -->
    <section class="content">


<?php
    //include_once $_SERVER["DOCUMENT_ROOT"] . '/Hathor/Vista/Layouts/footer.php';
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
<!-- Funciones-Productos -->
<script src="/Hathor/Vista/verify.js"></script>