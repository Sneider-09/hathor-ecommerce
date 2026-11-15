$(document).ready(function(){

    $('#btn_administrador').hide()
    $('#icono_buscar').hide()
    
    bsCustomFileInput.init();
    carga()
    verificar_sesion()
    moment.locale('es')
    //setTimeout(verificar_sesion,2000)
    $('#marca').select2({
        placeholder: 'Selecciona la marca del producto.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })

    $('#marca_sol').select2({
        placeholder: 'Selecciona la marca del producto.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })

    $('#editar_marca_sol').select2({
        placeholder: 'Selecciona la marca del producto.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })

    function mostrar_menu_superior(usuario){
        let template = ''
        let template_filtros = ''
        //template = ``
        if(usuario===undefined || usuario=='' ||usuario==null){
            //Usuario sin sesion
            template += ``
        }else{
            //Usuario en sesion
            template+=`
                <!-- Carrito -->
                <li id="carrito" class="nav-item dropdown">
                    <!-- CODIGO DINAMICO -->
                </li>
                <!-- /.Carrito -->

                <!-- Favoritos -->
                <li id="favorito" class="nav-item dropdown">
                    <!-- CODIGO DINAMICO -->
                </li>

                <!-- Notificaciones -->
                <li id="notificacion" class="nav-item dropdown">
                    <!-- CODIGO DINAMICO -->
                </li>
            `
        }
        $('#carga_1').hide(500)
        $('#menu_superior').html(template)
    }

    function mostrar_menu_izquierdo(usuario){
        let template = ''
        //template = ``
        if(usuario===undefined || usuario=='' ||usuario==null){
            //Usuario sin sesion
            template += `
                <li class="nav-header" style="color:#1A2C32;">Usuario</li>
                <!-- Iniciar Sesion -->
                <li class="nav-item" id="nav_login">
                    <a class="nav-link" href="/Hathor/Vista/login.php" role="button">
                        <i class="nav-icon fa-solid fa-user-check" style="color: #315159;"></i>
                        <p style="color:#1A2C32;">
                            Iniciar sesión
                        </p> 
                    </a>
                </li>
                <!-- /.Iniciar Sesion -->
      
                <!-- Registro -->
                <li class="nav-item" id="nav_registro">
                    <a class="nav-link" href="/Hathor/Vista/registro.php" role="button">
                        <i class="nav-icon fa-solid fa-user-plus" style="color: #315159;"></i> 
                        <p style="color:#1A2C32;">
                            Registrate!
                        </p>
                    </a>
                </li>
                <!-- /.Registro -->
            `
        }else{
            //Usuario en sesion
            template+=`
            <li class="nav-header" style="color:#1A2C32;">Perfil</li>
            <!-- Mi Perfil -->
            <li class="nav-item" id="nav_perfil" style="color:#1A2C32;">
                <a id="active_nav_perfil" class="nav-link" href="/Hathor/Vista/mi_perfil.php" role="button">
                    <i class="nav-icon fa-solid fa-id-card-clip" style="color: #315159;"></i> 
                    <p id="nav_cont_per" style="color:#1A2C32;"> 
                        Mi Perfil
                    </p>
                </a>
            </li>
            <!-- /.Mi Perfil -->
            `
            if(usuario.tipo_usuario==1){
                template+=` 
                    <!-- Ventas -->
                    <li class="nav-item" id="nav_ventas" style="color:#1A2C32;">
                        <a id="active_nav_ventas" class="nav-link" href="/Hathor/Vista/Ventas/index.php" role="button">
                            <i class="nav-icon fas fa-cash-register" style="color: #315159;"></i> 
                            <p id="nav_cont_marc" style="color:#1A2C32;"> 
                                Ventas
                            </p>
                        </a>
                    </li>
                    <!-- /.Ventas -->
      
                    <!-- Inventario -->
                    <li class="nav-item" id="nav_inventario" style="color:#1A2C32;">
                        <a id="active_nav_inventario" class="nav-link" href="/Hathor/Vista/Productos/inventario.php" role="button">
                            <i class="nav-icon fas fa-boxes-stacked" style="color: #315159;"></i> 
                            <p id="nav_cont_invent" style="color:#1A2C32;"> 
                                Inventario
                            </p>
                        </a>
                    </li>
                    <!-- /.Inventario -->
                `
            }
            //Usuario Administrador
            if(usuario.tipo_usuario==2){
                template+=` 
                    <li class="nav-header" style="color:#1A2C32;">Mi Tienda</li>

                    <!-- Empleados -->
                    <li class="nav-item" id="nav_empleados" style="color:#1A2C32;">
                        <a id="active_nav_empleados" class="nav-link" href="/Hathor/Vista/Empleados/index.php" role="button">
                            <i class="nav-icon fas fa-users-line" style="color: #315159;"></i> 
                            <p id="nav_cont_marc" style="color:#1A2C32;"> 
                                Empleados
                            </p>
                        </a>
                    </li>
                    <!-- /.Empleados -->
      
                    <!-- Inventario -->
                    <li class="nav-item" id="nav_inventario" style="color:#1A2C32;">
                        <a id="active_nav_inventario" class="nav-link" href="/Hathor/Vista/Productos/inventario.php" role="button"> 
                            <i class="nav-icon fas fa-boxes-stacked" style="color: #315159;"></i> 
                            <p id="nav_cont_invent" style="color:#1A2C32;"> 
                                Inventario
                            </p>
                        </a>
                    </li>
                    <!-- /.Inventario -->

                    <!-- Ventas -->
                    <li class="nav-item" id="nav_ventas" style="color:#1A2C32;">
                        <a id="active_nav_ventas" class="nav-link" href="/Hathor/Vista/Ventas/index.php" role="button">
                            <i class="nav-icon fas fa-cash-register" style="color: #315159;"></i> 
                            <p id="nav_cont_marc" style="color:#1A2C32;"> 
                                Ventas
                            </p>
                        </a>
                    </li>
                    <!-- /.Ventas -->
      
      
                    <!-- Mensajes -->
                    <li class="nav-item" id="nav_mensajes" style="color:#1A2C32;">
                        <a id="active_nav_mensajes" class="nav-link" href="/Hathor/Vista/Mensajes" role="button">
                            <i class="nav-icon fa-solid fa-sms" style="color: #315159;"></i> 
                            <p id="nav_cont_men" style="color:#1A2C32;"> 
                                Mensajes
                            </p>
                        </a>
                    </li>
                    <!-- /.Mensajes -->
                `
            }
            //Usuario Vendedor
            if(usuario.tipo_usuario==3){
                template+=` 
                    <li class="nav-header" style="color:#1A2C32;">Ventas</li>
      
                    <!-- Catalogo -->
                    <li class="nav-item" id="nav_catalogo" style="color:#1A2C32;">
                        <a id="active_nav_catalogo" class="nav-link" href="/Hathor/Vista/Productos/inventario.php" role="button">
                            <i class="nav-icon fas fa-store" style="color: #315159;"></i> 
                            <p id="nav_cont_prod" style="color:#1A2C32;"> 
                                Catálogo
                            </p>
                        </a>
                    </li>
                    <!-- /.Catalogo -->

                    <!-- Pedidos -->
                    <li class="nav-item" id="nav_pedidos" style="color:#1A2C32;">
                        <a id="active_nav_pedidos" class="nav-link" href="/Hathor/Vista/pedidos.php" role="button">
                            <i class="nav-icon fas fa-truck-fast" style="color: #315159;"></i> 
                            <p id="nav_cont_pedidos" style="color:#1A2C32;"> 
                                Pedidos
                            </p>
                        </a>
                    </li>
                    <!-- /.Pedidos -->
      
                    <!-- Mensajes -->
                    <li class="nav-item" id="nav_mensajes" style="color:#1A2C32;">
                        <a id="active_nav_mensajes" class="nav-link" href="/Hathor/Vista/Mensajes" role="button">
                            <i class="nav-icon fa-solid fa-sms" style="color: #315159;"></i> 
                            <p id="nav_cont_men" style="color:#1A2C32;"> 
                                Mensajes
                            </p>
                        </a>
                    </li>
                    <!-- /.Mensajes -->
                `
            }
            //Usuario Bodeguero
            if(usuario.tipo_usuario==4){
                template+=` 
                <li class="nav-header" style="color:#1A2C32;">Bodega</li>
                <!-- Marcas -->
                <li class="nav-item" id="nav_marcas">
                    <a id="active_nav_marcas" class="nav-link" href="/Hathor/Vista/marcas.php" role="button">
                        <i class="nav-icon fas fa-dolly-flatbed" style="color: #315159;"></i> 
                        <p id="nav_cont_marc" style="color:#1A2C32;"> 
                            Marcas
                        </p>
                    </a>
                </li>
                <!-- /.Marcas -->
      
                <!-- Productos -->
                <li class="nav-item" id="nav_productos" style="color:#000000;">
                    <a id="active_nav_productos" class="nav-link" href="/Hathor/Vista/Productos" role="button">
                        <i class="nav-icon fas fa-store" style="color: #315159;"></i> 
                        <p id="nav_cont_prod" style="color:#000000;"> 
                            Productos
                        </p>
                    </a>
                </li>
                <!-- /.Productos -->
      
                <!-- Mensajes -->
                <li class="nav-item" id="nav_mensajes" style="color:#1A2C32;">
                    <a id="active_nav_mensajes" class="nav-link" href="/Hathor/Vista/Mensajes" role="button">
                        <i class="nav-icon fa-solid fa-sms" style="color: #315159;"></i> 
                        <p id="nav_cont_men" style="color:#1A2C32;"> 
                            Mensajes
                        </p>
                    </a>
                </li>
                <!-- /.Mensajes -->
                `
            }
            //Usuario Cliente
            if(usuario.tipo_usuario==5){
                template+=` 
                    <!-- Notificaciones -->
                    <li class="nav-item" id="nav_notificaciones">
                        <a id="active_nav_notificaciones" class="nav-link" href="/Hathor/Vista/notificaciones.php" role="button">
                            <i class="nav-icon fa-solid fa-bell" style="color: #315159;"></i> 
                            <p id="nav_cont_noti" style="color:#1A2C32;"> 
                                Notificaciones
                            </p>
                        </a>
                    </li>
                    <!-- /.Notificaciones -->
        
                    <!-- Favoritos -->
                    <li class="nav-item" id="nav_favoritos" style="color:#1A2C32;">
                        <a id="active_nav_favoritos" class="nav-link" href="/Hathor/Vista/favoritos.php" role="button">
                            <i class="nav-icon fa-solid fa-heart-circle-check" style="color: #315159;"></i> 
                            <p id="nav_cont_fav" style="color:#1A2C32;"> 
                                Favoritos
                            </p>
                        </a>
                    </li>
                    <!-- /.Favoritos -->

                    <!-- Carrito -->
                    <li class="nav-item" id="nav_carrito" style="color:#1A2C32;">
                        <a id="active_nav_carrito" class="nav-link" href="/Hathor/Vista/carrito.php" role="button">
                            <i class="nav-icon fa-solid fa-cart-arrow-down" style="color: #315159;"></i> 
                            <p id="nav_cont_car" style="color:#1A2C32;"> 
                                Carrito
                            </p>
                        </a>
                    </li>
                    <!-- /.Carrito -->
                `
            }
      
            template+=`
      
                <div class="user-panel mt-3 pb-3 mb-3 d-flex"></div>
                <!-- Recursos -->
                <li class="nav-item">
                    <a id="active_nav_iconos" href="/Hathor/Controlador/cerrar_sesion.php" class="nav-link">
                        <i class="nav-icon fa-solid fa-user-lock" style="color: #315159;"></i>
                        <p style="color:#1A2C32;">
                            Cerrar sesión
                        </p>
                    </a>
                </li>
                <!-- /.Recursos -->
            `
        }
        $('#carga_2').hide(500)
        $('#menu_izquierdo').html(template)
    }

    async function verificar_sesion(){
        funcion = "verificar_sesion"
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                if(response!=''){
                    let sesion = JSON.parse(response)
                    if(sesion.tipo_usuario==4){
                    //Sesion iniciada->Usuarios que no sean clientes
                    $('#avatar_menu').attr('src','/Hathor/Recursos/Img/Avatar/'+sesion.avatar)
                    $('#usuario_menu').text(sesion.nombre_usuario)
                    mostrar_menu_superior(sesion)
                    mostrar_menu_izquierdo(sesion)
                    $('#active_nav_productos').addClass('active')
                    mostrar_todos_productos()
                    selecciona_marca()
                    $('#btn_administrador').show()

                    contadores()

                    cerrar_carga()
                    }else{
                        location.href = '/Hathor/'
                    }

                }else{
                    //Sin iniciar sesion
                    //mostrar_menu_superior()
                    //mostrar_menu_izquierdo()
                    location.href = '/Hathor/Vista/login.php'
                }

            } catch (error){
                console.error(error)
                //console.log(response)   
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    }

    async function selecciona_marca(){
        funcion = "selecciona_marca"
        let data = await fetch('/Hathor/Controlador/controlador_marcas.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let marcas = JSON.parse(response)
                //console.log(marcas)
                let template = ''
                marcas.forEach(marca => {
                    template +=`
                        <option value="${marca.id}">${marca.marca}</option>
                    `
                });
                $('#marca').html(template)
                $('#marca').val('').trigger('change')

                $('#marca_sol').html(template)
                $('#marca_sol').val('').trigger('change')

                $('#editar_marca_sol').html(template)
                $('#editar_marca_sol').val('').trigger('change')


            } catch (error){
                console.error(error)
                //console.log(response)   
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    }

    async function mostrar_todos_productos(){
        funcion = "mostrar_todos_productos"
        let data = await fetch('/Hathor/Controlador/controlador_productos.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let productos = JSON.parse(response)
                //console.log(productos)

                $('#productos').DataTable( {
                    data: productos,
                    "aaSorting": [],
                    "searching": true,
                    "scrollX": false,
                    "autoWidth": false,
                    "responsive":true,
                    "processing":true,
                    columns: [
                        {
                            "render":function(data,type,datos,meta){
                                let fecha_creacion = moment(datos.fecha_creacion+' '+datos.hora_creacion,'DD-MM-YYYY HH:mm:ss')
                                let hora_creacion = moment(datos.hora_creacion,'HH:mm:ss')

                                let fecha_hora_creacion
                                if(datos.bandera_fecha_creacion=='1'){
                                    fecha_hora_creacion = hora_creacion.fromNow()
                                }else{
                                    fecha_hora_creacion = fecha_creacion.format('LLL')
                                }

                                let fecha_edicion = moment(datos.fecha_edicion+' '+datos.hora_edicion,'DD-MM-YYYY HH:mm:ss')
                                let hora_edicion = moment(datos.hora_edicion,'HH:mm:ss')
            
                                let fecha_hora_edicion
                                if(datos.bandera_fecha_edicion=='1'){
                                    fecha_hora_edicion = hora_edicion.fromNow()
                                }else{
                                    fecha_hora_edicion = fecha_edicion.format('LLL')
                                }

                                let template = `
                                    <div class="card card-widget widget-user-2">
                                        <div class="widget-user-header bg-light">
                                            <div class="widget-user-image">
                                                <img class="img-circle elevation-2" src="/Hathor/Recursos/Img/Marcas/${datos.logo}" alt="User Avatar">
                                            </div>

                                            <h3 class="widget-user-username">${datos.nombre_producto}</h3>
                                            <h5 class="widget-user-desc">${datos.marca}</h5>
                                        </div>

                                        <div class="card-footer p-0">
                                            <div class="card-body pt-2">
                                                <div class="row">
                                                    <div class="col-md-7">
                                                        <ul class="ml-4 mb-0 fa-ul text-muted">
                                                            <li class="text-muted"><span class="fa-li"><i class="fas fa-lg fa-tag"></i></span> Nombre corto: ${datos.nombre_corto}</li>
                                                            <li class="text-muted"><span class="fa-li"><i class="fas fa-lg fa-barcode"></i></span> SKU: ${datos.sku}</li>
                                                            <li class="text-muted"><span class="fa-li"><i class="fas fa-lg fa-calendar"></i></span> Creado: ${fecha_hora_creacion}</li>
                                                            <li class="text-muted"><span class="fa-li"><i class="fas fa-lg fa-clock"></i></span> Modificado: ${fecha_hora_edicion}</li>
                                                        </ul>
                                                    </div>
                                                    <div class="col-md-5 text-center">
                                                        <img width="150" height="150" src="/Hathor/Recursos/Img/Productos/${datos.imagen_principal}" alt="${datos.imagen_principal}" class="img-fluid">
                                                    </div>
                                                </div>
                                            </div>`
                                            if(datos.en_venta=='si'){
                                                template+=`
                                                    <div class="ribbon-wrapper ribbon-xl">
                                                        <div class="ribbon text-xl" style="background-color:#5eabb2; color:#F2F9F9;">
                                                            En venta
                                                        </div>
                                                    </div>
                                                `
                                            }
                                            
                                        template+= `
                                            <div class="card-footer">
                                            
                                                <div class="text-right">`
                                                    if(datos.tipo_usuario!=4){
                                                        template+= `<button class="alerta_usuario btn" style="background-color: #3A7680; color: #bfe1e2;" title="Editar producto" type="button"><i class="fas fa-paintbrush"></i></button>
                                                                <button class="alerta_usuario btn" style="background-color: #bfe1e2; color: #1a2c32;" title="Eliminar producto" type="button"><i class="fas fa-trash-alt"></i></button>`
                                                    }else{
                                                        template+= `<button id="${datos.id}" 
                                                                            nombre="${datos.nombre_producto}"
                                                                            nombre_corto="${datos.nombre_corto}"
                                                                            sku="${datos.sku}"
                                                                            detalles="${datos.detalles}" 
                                                                            imagen_principal="${datos.imagen_principal}"
                                                                            marca="${datos.marca}"  
                                                                            logo="${datos.logo}" 
                                                                            class="editar btn" style="background-color: #3A7680; color: #bfe1e2;" title="Editar producto" type="button" data-bs-toggle="modal" data-bs-target="#modal_editar_producto"><i class="fas fa-paintbrush"></i></button>
                                                                <button id="${datos.id}" nombre="${datos.nombre_producto}" img="${datos.imagen_principal}" class="eliminar btn" style="background-color: #bfe1e2; color: #1a2c32;" title="Eliminar producto" type="button"><i class="fas fa-trash-alt"></i></button>`
                                                    }
                                                    if(datos.tipo_usuario==3){
                                                        if(datos.en_venta=='no'){
                                                            template+=`
                                                                <a class="btn" style="background-color: #bfe1e2; color: #1a2c32;" href="/Hathor/Vista/Productos/vender.php?producto=${datos.nombre_producto}&&id=${datos.id}" type="button">Vender</i></a>
                                                            `
                                                        }

                                                        if(datos.en_venta=='vendido_antes'){
                                                            template+=`
                                                                <button class="actualizar_venta btn" style="background-color: #bfe1e2; color: #1a2c32;" id="${datos.id}" type="button">Vender</i></button>
                                                            `
                                                        }
                                                    }
                                
                                    template+=`</div>
                                            </div>
                                        </div>
                                    </div>
                                `
                                return template
                            }
                        }
                    ],
                    "destroy": true,
                    "language": espanol
                } );
                
            } catch (error){
                console.error(error)
                //console.log(response)
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    }

    $(document).on('click','.alerta_usuario',(e)=>{
        toastr.error('No tiene permiso para ejecutar esta acción','Información')
    })

    async function guardar_producto(datos){
        let data = await fetch('/Hathor/Controlador/controlador_productos.php',{
            method: 'POST',
            body: datos
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='producto_creado'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Producto creado...',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_todos_productos()
                        $('#form-producto').trigger('reset')
                    })
                }
                
            } catch (error){
                console.error(error)
                //console.log(response)
                Swal.fire({
                    icon: 'error',
                    title: 'Opps...',
                    text: 'Error al crear el producto...'
                })
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    }

    $.validator.setDefaults({
        submitHandler: function () {
            //alert('validado')
            let funcion = "guardar_productos"
            let datos = new FormData($('#form-producto')[0])
            datos.append("funcion",funcion)
            //console.log('HOLAAAA')
            guardar_producto(datos)
        }
    });
    jQuery.validator.addMethod("sku_existente",
    function(value,element){
      let funcion = "verificar_sku"
      let bandera;
      $.ajax({
        type: "POST",
        url: "/Hathor/Controlador/controlador_productos.php",
        data: 'funcion='+funcion+'&&value='+value,
        async: false,
        success: function(response){
          //console.log(response)
          if(response=="existe"){
            bandera = false
          }else{  
            bandera = true
          }
        }
      })
      //console.log(bandera)
      return bandera
    },
    "Este código SKU ya esiste");
    $('#form-producto').validate({
        rules: {
            nombre_producto: {
              required: true,
              minlength: 2
            },
            nombre_corto: {
                required: true,
                minlength: 2
            },
            sku: {
                required: true,
                sku_existente: true,
                minlength: 5
            },
            detalles: {
                required: true,
                minlength: 10,
                maxlength: 100
            },
            imagen: {
              required: true,
              extension: "png|jpg|jpeg"
            }
        },
        messages: {
            nombre_producto: {
              required: "Campo obligatorio.",
              minlength: "Se requiere al menos 2 caracteres."
            },
            nombre_corto: {
                required: "Campo obligatorio.",
                minlength: "Se requiere al menos 2 caracteres."
            },
            sku: {
                required: "Campo obligatorio.",
                minlength: "Se requiere al menos 5 caracteres."
            },
            detalles: {
                required: "Campo obligatorio.",
                minlength: "Se requiere al menos 10 caracteres.",
                maxlength: "Se permiten 100 caracteres mínimo."
            },
            imagen: {
              required: "Campo obligatorio.",
              extension: "Solo se admiten formatos: png, jpg ó jpeg "
            }
        },
        errorElement: 'span',
        errorPlacement: function (error, element) {
            error.addClass('invalid-feedback');
            element.closest('.form-group').append(error);
        },
        highlight: function (element, errorClass, validClass) {
            $(element).addClass('is-invalid');
            $(element).removeClass('is-valid');
        },
        unhighlight: function (element, errorClass, validClass) {
            $(element).removeClass('is-invalid');
            $(element).addClass('is-valid');
        }
    });

    async function editar_producto(datos){
        let data = await fetch('/Hathor/Controlador/controlador_productos.php',{
            method: 'POST',
            body: datos
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='success'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Producto editado.',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        $('#widget_nombre_producto').text(respuesta.nombre_producto)
                        if(respuesta.logo!=''){
                            $('#widget_imagen_producto').attr('src','/Hathor/Recursos/Img/Productos/'+respuesta.img)
                        }
                        mostrar_todos_productos()
                        $('#form-producto_editar').trigger('reset')
                        $('#modal_editar_producto').modal('hide')
                    })
                }else if(respuesta.mensaje=='danger'){
                    Swal.fire({
                        icon: 'warning',
                        title: 'Oops...',
                        text: 'Para guardar se deben hacer algunos cambios.'
                    })
                    $('#modal_editar_producto').modal('hide')
                }else if(respuesta.mensaje=='error_producto'){
                    Swal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: 'Algunos datos ya están en el sistema.'
                    })
                    $('#editar_producto').val(respuesta.nombre_producto)
                }
                
            } catch (error){
                console.error(error)
                //console.log(response)
                if(response=='error'){
                    Swal.fire({
                        icon: 'error',
                        title: 'Advertencia',
                        text: 'Se detectaron alteraciones de datos en el sistema.',
                        showConfirmButton: false,
                        timer: 2000
                    }).then(function(){
                        window.location.href = window.location.href
                    })
                }
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    }

    $(document).on('click','.editar',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        let nombre = $(elemento).attr('nombre')
        let nombre_corto = $(elemento).attr('nombre_corto')
        let sku = $(elemento).attr('sku')
        let imagen_principal = $(elemento).attr('imagen_principal')
        let logo = $(elemento).attr('logo')
        let marca = $(elemento).attr('marca')
        //console.log(id)
        $('#widget_nombre_producto').text(nombre)
        let template=`
            <img width="30" height="30" src="/Hathor/Recursos/Img/Marcas/${logo}" class"img-circle"></img> ${marca} 
        `
        $('#widget_marca').html(template)
        $('#widget_imagen_producto').attr('src','/Hathor/Recursos/Img/Productos/'+imagen_principal)
        $('#id_producto_editar').val(id)
        $('#editar_producto_oculto').val(nombre)
        $('#editar_sku_oculto').val(sku)
        $('#editar_producto').val(nombre)
        $('#editar_nombre_corto').val(nombre_corto)
        $('#editar_sku').val(sku)
    })

    $.validator.setDefaults({
        submitHandler: function () {
            let funcion = "editar_producto"
            let datos = new FormData($('#form-producto_editar')[0])
            datos.append('funcion',funcion)
            //alert('Validado')
            //console.log(datos)
            editar_producto(datos)
        }
    });
    jQuery.validator.addMethod("sku_existente",
    function(value,element){
      let funcion = "verificar_sku"
      let bandera;
      $.ajax({
        type: "POST",
        url: "/Hathor/Controlador/controlador_productos.php",
        data: 'funcion='+funcion+'&&value='+value,
        async: false,
        success: function(response){
          //console.log(response)
          if(response=="existe"){
            bandera = false
          }else{  
            bandera = true
          }
        }
      })
      //console.log(bandera)
      return bandera
    },
    "Este código SKU ya esiste");
    $('#form-producto_editar').validate({
        rules: {
            editar_producto: {
              required: true,
              minlength: 2
            },
            editar_nombre_corto: {
                required: true,
                minlength: 2
            },
            editar_sku: {
                required: true,
                minlength: 5
            },
            editar_imagen: {
                extension: "png|jpg|jpeg"
            }
        },
        messages: {
            editar_producto: {
              required: "Campo obligatorio.",
              minlength: "Se requiere al menos 2 caracteres."
            },
            editar_nombre_corto: {
                required: "Campo obligatorio.",
                minlength: "Se requiere al menos 2 caracteres."
            },
            editar_sku: {
                required: "Campo obligatorio.",
                minlength: "Se requiere al menos 5 caracteres."
            },
            editar_imagen: {
              extension: "Solo se admiten formatos: png, jpg ó jpeg "
            }
        },
        errorElement: 'span',
        errorPlacement: function (error, element) {
            error.addClass('invalid-feedback');
            element.closest('.form-group').append(error);
        },
        highlight: function (element, errorClass, validClass) {
            $(element).addClass('is-invalid');
            $(element).removeClass('is-valid');
        },
        unhighlight: function (element, errorClass, validClass) {
            $(element).removeClass('is-invalid');
            $(element).addClass('is-valid');
        }
    });

    async function eliminar_producto(id,nombre){
        let funcion = "eliminar_producto"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_productos.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id='+ id + '&&nombre='+ nombre
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                respuesta = JSON.parse(response)
                //console.log(respuesta)
                
            } catch (error){
                console.error(error)
                //console.log(response)
                if(response=='error'){
                    Swal.fire({
                        icon: 'error',
                        title: 'Advertencia',
                        text: 'Se detectaron alteraciones de datos en el sistema.'
                    })
                }
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
        return respuesta
    }

    $(document).on('click','.eliminar',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        let nombre = $(elemento).attr('nombre')
        let img = $(elemento).attr('img')
        //console.log(id+' '+nombre+' '+img)

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
              confirmButton: 'btn btn-secondary',
              cancelButton: 'btn btn-info mr-2'
            },
            buttonsStyling: false
          })
          
          swalWithBootstrapButtons.fire({
            title: '¿Está seguro de eliminar el producto: '+nombre+'?',
            text: "No podrá recuperarlo.",
            imageUrl: '/Hathor/Recursos/Img/Productos/'+img,
            imageWidth: 100,
            imageHeight: 100,
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_producto(id,nombre).then(respuesta=>{
                    //console.log(respuesta)
                    if(respuesta.mensaje=='eliminada'){
                        swalWithBootstrapButtons.fire(
                            'Eliminado!',
                            'Se eliminó el producto: '+nombre,
                            'success'
                        )
                        mostrar_todos_productos()
                    }
                })
            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado',
                'Continuas con el producto: '+nombre,
                'error'
              )
            }
          })
    })

    async function contadores(){
        funcion = "contadores"
        let data = await fetch('/Hathor/Controlador/controlador_destino.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let contadores = JSON.parse(response)
                //console.log(contadores)   
                let template = ``
                let template_1 = ``

                if(contadores.contador_mensaje > 0){
                    template = `
                        <i class="fas fa-inbox"></i> Recibidos
                        <span class="badge bg-danger float-right" style="background-color: #5eabb2; color: #F2F9F9;">${contadores.contador_mensaje}</span>
                    `

                    template_1 = `
                        Mensajes <span class="badge badge-danger" style="background-color: #5eabb2; color: #F2F9F9;">${contadores.contador_mensaje}</span>
                    `
                }else{
                    template = `
                        <i class="fas fa-inbox"></i> Recibidos
                    `
                    template_1 = `
                        Mensajes
                    `
                }
                $('#recibidos').html(template)
                $('#nav_cont_men').html(template_1)

            } catch (error){
                console.error(error)
                //console.log(response)   
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    }

    $(document).on('click','.abrir_cerrar',(e)=>{
        let elemento = $(this)[0].activeElement
        let opcion = $(elemento).attr('opcion')
        //console.log(opcion)

        if(opcion=="cerrar"){
            //console.log('CERRADO')
            $('.abrir_cerrar').attr('opcion','abrir')
            $('#icono_menu_izquierdo').removeClass('fa-solid fa-angles-left').addClass('fa-solid fa-angles-right')
            $('.abrir_cerrar').attr('title','Abrir Menú')
        }

        if(opcion=="abrir"){
            //console.log('ABIERTO')
            $('.abrir_cerrar').attr('opcion','cerrar')
            $('#icono_menu_izquierdo').removeClass('fa-solid fa-angles-right').addClass('fa-solid fa-angles-left')
            $('.abrir_cerrar').attr('title','Ocultar Menú')
        }
    })

    function carga(mensaje){
        if(mensaje=='' || mensaje==null){
            mensaje = 'Cargando datos...'
        }  
        let template = `
        <div class="loadingio-spinner-spinner-977el9wwy2v"><div class="ldio-4j5ay0xf86g">
        <div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div>
        </div></div>`
        
        Swal.fire({
            position: 'center',
            title: mensaje,
            html: template,
            showConfirmButton: false
        })
    } 

    function cerrar_carga(mensaje,tipo){
        if(mensaje=='' || mensaje==null){
            Swal.close()
        }else{
            Swal.fire({
                position: 'center',
                title: mensaje,
                icon: tipo,
                showConfirmButton: false
            }) 
        }
    }
})

let espanol = {
    "processing": "Procesando...",
    "lengthMenu": "Mostrar _MENU_ registros",
    "zeroRecords": "No se encontraron resultados",
    "emptyTable": "Ningún dato disponible en esta tabla",
    "infoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
    "infoFiltered": "(filtrado de un total de _MAX_ registros)",
    "search": "Buscar:",
    "infoThousands": ",",
    "loadingRecords": "Cargando...",
    "paginate": {
        "first": "Primero",
        "last": "Último",
        "next": "Siguiente",
        "previous": "Anterior"
    },
    "aria": {
        "sortAscending": ": Activar para ordenar la columna de manera ascendente",
        "sortDescending": ": Activar para ordenar la columna de manera descendente"
    },
    "buttons": {
        "copy": "Copiar",
        "colvis": "Visibilidad",
        "collection": "Colección",
        "colvisRestore": "Restaurar visibilidad",
        "copyKeys": "Presione ctrl o u2318 + C para copiar los datos de la tabla al portapapeles del sistema. <br \/> <br \/> Para cancelar, haga clic en este mensaje o presione escape.",
        "copySuccess": {
            "1": "Copiada 1 fila al portapapeles",
            "_": "Copiadas %ds fila al portapapeles"
        },
        "copyTitle": "Copiar al portapapeles",
        "csv": "CSV",
        "excel": "Excel",
        "pageLength": {
            "-1": "Mostrar todas las filas",
            "_": "Mostrar %d filas"
        },
        "pdf": "PDF",
        "print": "Imprimir",
        "renameState": "Cambiar nombre",
        "updateState": "Actualizar",
        "createState": "Crear Estado",
        "removeAllStates": "Remover Estados",
        "removeState": "Remover",
        "savedStates": "Estados Guardados",
        "stateRestore": "Estado %d"
    },
    "autoFill": {
        "cancel": "Cancelar",
        "fill": "Rellene todas las celdas con <i>%d<\/i>",
        "fillHorizontal": "Rellenar celdas horizontalmente",
        "fillVertical": "Rellenar celdas verticalmentemente"
    },
    "decimal": ",",
    "searchBuilder": {
        "add": "Añadir condición",
        "button": {
            "0": "Constructor de búsqueda",
            "_": "Constructor de búsqueda (%d)"
        },
        "clearAll": "Borrar todo",
        "condition": "Condición",
        "conditions": {
            "date": {
                "after": "Despues",
                "before": "Antes",
                "between": "Entre",
                "empty": "Vacío",
                "equals": "Igual a",
                "notBetween": "No entre",
                "notEmpty": "No Vacio",
                "not": "Diferente de"
            },
            "number": {
                "between": "Entre",
                "empty": "Vacio",
                "equals": "Igual a",
                "gt": "Mayor a",
                "gte": "Mayor o igual a",
                "lt": "Menor que",
                "lte": "Menor o igual que",
                "notBetween": "No entre",
                "notEmpty": "No vacío",
                "not": "Diferente de"
            },
            "string": {
                "contains": "Contiene",
                "empty": "Vacío",
                "endsWith": "Termina en",
                "equals": "Igual a",
                "notEmpty": "No Vacio",
                "startsWith": "Empieza con",
                "not": "Diferente de",
                "notContains": "No Contiene",
                "notStarts": "No empieza con",
                "notEnds": "No termina con"
            },
            "array": {
                "not": "Diferente de",
                "equals": "Igual",
                "empty": "Vacío",
                "contains": "Contiene",
                "notEmpty": "No Vacío",
                "without": "Sin"
            }
        },
        "data": "Data",
        "deleteTitle": "Eliminar regla de filtrado",
        "leftTitle": "Criterios anulados",
        "logicAnd": "Y",
        "logicOr": "O",
        "rightTitle": "Criterios de sangría",
        "title": {
            "0": "Constructor de búsqueda",
            "_": "Constructor de búsqueda (%d)"
        },
        "value": "Valor"
    },
    "searchPanes": {
        "clearMessage": "Borrar todo",
        "collapse": {
            "0": "Paneles de búsqueda",
            "_": "Paneles de búsqueda (%d)"
        },
        "count": "{total}",
        "countFiltered": "{shown} ({total})",
        "emptyPanes": "Sin paneles de búsqueda",
        "loadMessage": "Cargando paneles de búsqueda",
        "title": "Filtros Activos - %d",
        "showMessage": "Mostrar Todo",
        "collapseMessage": "Colapsar Todo"
    },
    "select": {
        "cells": {
            "1": "1 celda seleccionada",
            "_": "%d celdas seleccionadas"
        },
        "columns": {
            "1": "1 columna seleccionada",
            "_": "%d columnas seleccionadas"
        },
        "rows": {
            "1": "1 fila seleccionada",
            "_": "%d filas seleccionadas"
        }
    },
    "thousands": ".",
    "datetime": {
        "previous": "Anterior",
        "next": "Proximo",
        "hours": "Horas",
        "minutes": "Minutos",
        "seconds": "Segundos",
        "unknown": "-",
        "amPm": [
            "AM",
            "PM"
        ],
        "months": {
            "0": "Enero",
            "1": "Febrero",
            "10": "Noviembre",
            "11": "Diciembre",
            "2": "Marzo",
            "3": "Abril",
            "4": "Mayo",
            "5": "Junio",
            "6": "Julio",
            "7": "Agosto",
            "8": "Septiembre",
            "9": "Octubre"
        },
        "weekdays": [
            "Dom",
            "Lun",
            "Mar",
            "Mie",
            "Jue",
            "Vie",
            "Sab"
        ]
    },
    "editor": {
        "close": "Cerrar",
        "create": {
            "button": "Nuevo",
            "title": "Crear Nuevo Registro",
            "submit": "Crear"
        },
        "edit": {
            "button": "Editar",
            "title": "Editar Registro",
            "submit": "Actualizar"
        },
        "remove": {
            "button": "Eliminar",
            "title": "Eliminar Registro",
            "submit": "Eliminar",
            "confirm": {
                "_": "¿Está seguro que desea eliminar %d filas?",
                "1": "¿Está seguro que desea eliminar 1 fila?"
            }
        },
        "error": {
            "system": "Ha ocurrido un error en el sistema (<a target=\"\\\" rel=\"\\ nofollow\" href=\"\\\">Más información&lt;\\\/a&gt;).<\/a>"
        },
        "multi": {
            "title": "Múltiples Valores",
            "info": "Los elementos seleccionados contienen diferentes valores para este registro. Para editar y establecer todos los elementos de este registro con el mismo valor, hacer click o tap aquí, de lo contrario conservarán sus valores individuales.",
            "restore": "Deshacer Cambios",
            "noMulti": "Este registro puede ser editado individualmente, pero no como parte de un grupo."
        }
    },
    "info": "Mostrando _START_ a _END_ de _TOTAL_ registros",
    "stateRestore": {
        "creationModal": {
            "button": "Crear",
            "name": "Nombre:",
            "order": "Clasificación",
            "paging": "Paginación",
            "search": "Busqueda",
            "select": "Seleccionar",
            "columns": {
                "search": "Búsqueda de Columna",
                "visible": "Visibilidad de Columna"
            },
            "title": "Crear Nuevo Estado",
            "toggleLabel": "Incluir:"
        },
        "emptyError": "El nombre no puede estar vacio",
        "removeConfirm": "¿Seguro que quiere eliminar este %s?",
        "removeError": "Error al eliminar el registro",
        "removeJoiner": "y",
        "removeSubmit": "Eliminar",
        "renameButton": "Cambiar Nombre",
        "renameLabel": "Nuevo nombre para %s",
        "duplicateError": "Ya existe un Estado con este nombre.",
        "emptyStates": "No hay Estados guardados",
        "removeTitle": "Remover Estado",
        "renameTitle": "Cambiar Nombre Estado"
    }
} 