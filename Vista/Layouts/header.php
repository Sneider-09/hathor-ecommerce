<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/png" href="/Hathor/Recursos/Img/logo.png">
  
  <!-- Selectt2 -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/select2.min.css">
  <!-- Font Awesome -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/all.min.css">
  <!-- Theme style -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/adminlte.min.css">
  <!-- SweetAlert2 -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/sweetalert2.min.css">
  <!-- Toastr-Alert -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/toastr.min.css">
  <!-- DataTable -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/datatables.min.css">
  <!-- ChartJs -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/Chart.min.css">
  <!-- Spinner -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/css_spinner.css">
  <!-- Loader -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/css/css_loader.css">
  <!-- tempusdominus -->
  <link rel="stylesheet" href="/Hathor/Recursos/Css/tempusdominus-bootstrap-4.min.css">
</head>

<style>
  * {
      font-size: 1.06rem; /* Ajusta el tamaño de la fuente según tus necesidades */
  }

  .custom-file-input ~ .custom-file-label::after {
    content: "Buscar";
  }

  .page-item.active .page-link{
    background-color: #92cace !important;
    color: #1A2C32; 
  }
  /*.page-link{
    color: black !important;
  }*/
  .nav-link.active{
    background-color: #92cace !important;
    color: #1A2C32; 
  }

  .dropdown-item.active, .dropdown-item:active {
      background-color: #ddf0f0 !important;
      color: #1A2C32; 
    }
</style>

<body class="sidebar-mini layout-footer-fixed layout-navbar-fixed layout-fixed">
<!-- Site wrapper sidebar-collapse-->
<div class="wrapper">
  <!-- Navbar -->
  <nav class="main-header navbar navbar-expand navbar-light" style="background-color:#3A7680;">
    <!-- Left navbar links -->
    <ul class="navbar-nav">
      <li class="nav-item">
        <a opcion="abrir" class="abrir_cerrar nav-link" data-widget="pushmenu" href="#" role="button" title="Ocultar Menú"><i id="icono_menu_izquierdo" class="fas fa-angles-right" style="color: #bfe1e2;"></i></a>
      </li>

      <li class="nav-item dropdown" id="icono_filtros">

      </li>

      <li class="nav-item" id="icono_buscar">
        <a class="nav-link" data-widget="navbar-search" href="#" role="button" title="Buscar">
          <i class="fas fa-search" style="color: #bfe1e2;"></i>
        </a>
        <div class="navbar-search-block" style="display: none;">
          <form class="form-inline" id="form_busqueda">
            <div class="input-group input-group-sm">
              <input class="form-control form-control-navbar" type="search" placeholder="Buscar" aria-label="Search" id="buscar">
              <div class="input-group-append">
                <button class="btn btn-navbar" type="submit" id="lupa">
                  <i class="fas fa-search"></i>
                </button>
                <button class="btn btn-navbar" type="button" data-widget="navbar-search">
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
          </form>
        </div>
      </li>

      <li class="nav-item" id="icono_inicio" >
        <a href="/Hathor/" class="nav-link" style="color: #bfe1e2;">Inicio</a>
      </li>
    </ul>

    <!-- Navegacion-Iconos -->
    <ul id="menu_superior" class="navbar-nav ml-auto">
      <!-- CODIGO ASINCRONO -->
      <div id="carga_1" class="overlay">
        <div class="loader">
          <div></div>
        </div>
      </div>
    </ul>
    <!-- /.Navegacion-Iconos -->
  </nav>

  <!-- Main Sidebar Container -->
  <aside class="main-sidebar sidebar-dark-gray elevation-4" style="background-color:#F2F9F9;">
    <!-- Brand Logo -->
    <a href="/Hathor/" class="brand-link" style="background-color:#3A7680;">
      <img src="/Hathor/Recursos/Img/logo.png" alt="Hathor Logo" class="brand-image img-circle elevation-3" style="opacity: .8">
      <span class="brand-text font-weight-light" style="color:#F2F9F9;">Hathor</span>
    </a>

    <!-- Sidebar -->
    <div class="sidebar os-host os-theme-light os-host-resize-disabled os-host-scrollbar-horizontal-hidden os-host-transition os-host-overflow os-host-overflow-y">
      <!-- Sidebar user (optional) -->
      <div class="user-panel mt-3 pb-3 mb-3 d-flex">
        <div class="image">
          <img id="avatar_menu" src="/Hathor/Recursos/Img/bienvenida.png" class="img-circle elevation-2" alt="User Image">
        </div>
        <div class="info">
          <a id="usuario_menu" href="#" class="d-block" style="color:#1A2C32;">¡Bienvenido!</a>
        </div>
      </div>

      <!-- Menu -->
      <nav class="mt-2">
        <ul id="menu_izquierdo" class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
          <!-- CODIGO ASINCRONO -->
          <div id="carga_2" class="overlay text-center text-secondary">
            <div class="loader">
              <div></div>
            </div>
          </div>
        </ul>
      </nav>
      <!-- /.Menu -->
    </div>
    <!-- /.sidebar -->
  </aside>
  <!-- /.Main Sidebar Container -->

  <!-- Content Wrapper. Contains page content -->
  <div class="content-wrapper">