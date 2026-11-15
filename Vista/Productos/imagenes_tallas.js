$(document).ready(function(){
    
    bsCustomFileInput.init();
    carga()
    $('#icono_buscar').hide()
    verificar_sesion()
    moment.locale('es')
    //setTimeout(verificar_sesion,2000)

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
                    if(sesion.tipo_usuario==3){ 
                        //Sesion iniciada->Usuarios que no sean clientes
                        $('#avatar_menu').attr('src','/Hathor/Recursos/Img/Avatar/'+sesion.avatar)
                        $('#usuario_menu').text(sesion.nombre_usuario)
                        mostrar_menu_superior(sesion)
                        mostrar_menu_izquierdo(sesion)
                        mostrar_imagenes_producto()
                        mostrar_tallas_producto()
                        mostrar_caracteristicas_producto()
                        $('#active_nav_catalogo').addClass('active')

                        if(sesion.tipo_usuario!=3){
                            location.href = '/Hathor/'
                            cerrar_carga()
                        }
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

    async function mostrar_imagenes_producto(){
        funcion = "mostrar_imagenes"
        let data = await fetch('/Hathor/Controlador/controlador_imagenes.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let imagenes = JSON.parse(response)
                //console.log(imagenes.length)
                let template = ''
                if(imagenes.length!=0){
                    imagenes.forEach(imagen => {
                        template += `
                            <span class="btn btn-app">
                                <button class="remover_imagen badge" style="background-color: #bfe1e2; color: #2d464c;" type="button" id="${imagen.id}" img="${imagen.imagen}">
                                    <i class="fas fa-trash"></i>
                                </button>
                                <img src="/Hathor/Recursos/Img/Productos/${imagen.imagen}" width="50" class="img-fluid" alt="IMG-PRODUCTO">
                            </span>
                        `
                    });
                }
                let imagenes_vacias = 4-imagenes.length
                for (let index = 0; index < imagenes_vacias; index++) {
                    template += `
                        <span class="btn btn-app" data-bs-toggle="modal" data-bs-target="#modal_agregar_imagen">
                            <i class="fa-solid fa-plus" type="button"></i>
                        </span>
                    `
                }
                
                $('#carga_3').hide(500)
                $('#imagenes_producto').html(template)
                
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

    async function eliminar_imagen(id,img){
        let funcion = "eliminar_imagen"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_imagenes.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id='+ id  + '&&img='+ img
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

    $(document).on('click','.remover_imagen',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        let img = $(elemento).attr('img')
        //console.log(id)

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
              confirmButton: 'btn btn-secondary',
              cancelButton: 'btn btn-info mr-2'
            },
            buttonsStyling: false
          })
          
          swalWithBootstrapButtons.fire({
            title: '¿Está seguro de eliminar la imagen?',
            text: "No podrá recuperarla.",
            imageUrl: '/Hathor/Recursos/Img/Productos/'+img,
            imageWidth: 100,
            imageHeight: 100,
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_imagen(id,img).then(respuesta=>{
                    //console.log(respuesta)
                    if(respuesta.mensaje=='eliminado'){
                        swalWithBootstrapButtons.fire(
                            'Eliminada!',
                            'Se eliminó la imagen',
                            'success'
                        )
                        mostrar_imagenes_producto()
                    }
                })
            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado',
                'Continuas con la imagen',
                'error'
              )
            }
          })
    })

    async function agregar_imagen(datos){
        let data = await fetch('/Hathor/Controlador/controlador_imagenes.php',{
            method: 'POST',
            body: datos
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='agregada'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Imagen guardada...',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_imagenes_producto()
                        $('#form-imagen').trigger('reset')
                        $('#modal_agregar_imagen').modal('hide')
                    })
                }
                
            } catch (error){
                console.error(error)
                //console.log(response)
                Swal.fire({
                    icon: 'error',
                    title: 'Opps...',
                    text: 'Error al guardar la imagen...'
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
            let funcion = "agregar_imagen"
            let datos = new FormData($('#form-imagen')[0])
            datos.append("funcion",funcion)
            //console.log(datos)
            agregar_imagen(datos)
        }
    });
    $('#form-imagen').validate({
        rules: {
            imagen: {
              required: true,
              extension: "png|jpg|jpeg"
            }
        },
        messages: {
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

    async function mostrar_tallas_producto(){
        funcion = "mostrar_tallas"
        let data = await fetch('/Hathor/Controlador/controlador_tallas.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let tallas = JSON.parse(response)
                //console.log(imagenes.length)
                let template = ''
                if(tallas.length!=0){
                    tallas.forEach(talla => {
                        template += `
                            <span class="btn btn-app">
                                <button class="remover_talla badge" style="background-color: #bfe1e2; color: #2d464c;" type="button" id="${talla.id}">
                                    <i class=" fas fa-trash"></i>
                                </button>
                                <i class="fas fa-shoe-prints" style="font-size: 16px; color: #315159;"></i> 
                                <span style="font-size: 18px;">${talla.talla}</span>
                            </span>
                        `
                    });
                }
                template += `
                        <span class="btn btn-app" data-bs-toggle="modal" data-bs-target="#modal_agregar_talla">
                            <i class="fas fa-shoe-prints" style="font-size: 16px; color: #315159;"></i> 
                            <span style="font-size: 18px;">Nueva</span>
                        </span>
                `
                
                
                $('#carga_1').hide(500)
                $('#tallas_producto').html(template)
                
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

    async function agregar_talla(datos){
        let data = await fetch('/Hathor/Controlador/controlador_tallas.php',{
            method: 'POST',
            body: datos
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='agregada'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Talla guardada...',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_tallas_producto()
                        $('#form-talla').trigger('reset')
                        $('#modal_agregar_talla').modal('hide')
                    })
                }
                
            } catch (error){
                console.error(error)
                //console.log(response)
                Swal.fire({
                    icon: 'error',
                    title: 'Opps...',
                    text: 'Error al guardar la talla...'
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
            let funcion = "agregar_talla"
            let datos = new FormData($('#form-talla')[0])
            datos.append("funcion",funcion)
            //console.log(datos)
            agregar_talla(datos)
        }
    });
    $('#form-talla').validate({
        rules: {
            talla: {
                required: true,
                digits: true,
                minlength: 1,
                maxlength: 3
            },
            pares_disponibles: {
                required: true,
                digits: true,
                minlength: 1,
                maxlength: 3
            },
        },
        messages: {
            talla: {
                required: "Campo obligatorio.",
                digits: "Solo se admiten números",
                minlength: "Mínimo 1 caracter.",
                maxlength: "Máximo 3 caracteres."
            },
            pares_disponibles: {
                required: "Campo obligatorio.",
                digits: "Solo se admiten números",
                minlength: "Mínimo 1 caracter.",
                maxlength: "Máximo 3 caracteres."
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

    async function eliminar_talla(id){
        let funcion = "eliminar_talla"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_tallas.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id='+ id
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

    $(document).on('click','.remover_talla',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        //console.log(id)

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
              confirmButton: 'btn btn-secondary',
              cancelButton: 'btn btn-info mr-2'
            },
            buttonsStyling: false
        })
          
          swalWithBootstrapButtons.fire({
            title: '¿Está seguro de eliminar la talla?',
            text: "No podrá recuperarla.",
            imageWidth: 100,
            imageHeight: 100,
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_talla(id).then(respuesta=>{
                    //console.log(respuesta)
                    if(respuesta.mensaje=='eliminado'){
                        swalWithBootstrapButtons.fire(
                            'Eliminada!',
                            'Se eliminó la talla',
                            'success'
                        )
                        mostrar_tallas_producto()
                    }
                })
            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado',
                'Continuas con la talla',
                'error'
              )
            }
          })
    })

    async function mostrar_caracteristicas_producto(){
        funcion = "mostrar_caracteristicas"
        let data = await fetch('/Hathor/Controlador/controlador_caracteristicas.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let caracteristicas = JSON.parse(response)
                //console.log(caracteristicas.length)
                let template = ''
                if(caracteristicas.length==0){
                    template += `
                        <h3 class="card-title">Sin caracteristicas agregadas</h3>
                    `
                }else{
                    template += `
                        <table class="table table-hover table-responsive">
                            <thead>
                                <tr>
                                    <th scope="col">N°</th>
                                    <th scope="col">Caracteristica</th>
                                    <th scope="col">Descripcion</th>
                                    <th scope="col">Opciones</th>
                                </tr>
                            </thead>
            
                            <tbody>
                    `
                    let contador = 0
                    caracteristicas.forEach(caracteristica => {
                        contador++
                        template+=`
                            <tr>
                                <td>${contador}</td>
                                <td>${caracteristica.titulo}</td>
                                <td>${caracteristica.descripcion}</td>
                                <td>
                                    <button class="remover_caracteristica btn" style="background-color: #ddf0f0; color: #1a2c32;" type="button" id="${caracteristica.id}">
                                        <i class=" fas fa-trash"></i>
                                    </button>

                                    <button class="editar_caracteristica btn" style="background-color: #3A7680; color: #ddf0f0;" type="button" data-bs-toggle="modal" data-bs-target="#modal_editar_caracteristica"
                                        id="${caracteristica.id}" titulo="${caracteristica.titulo}" descripcion="${caracteristica.descripcion}">
                                        <i class="fas fa-paintbrush"></i>
                                    </button>
                                </tr>
                        `
                    });
                    template+=`   
                            </tbody>
                        </table>
                    `
                }

                $('#carga_2').hide(500)
                $('#caracteristicas_producto').html(template)
                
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

    async function agregar_caracteristica(datos){
        let data = await fetch('/Hathor/Controlador/controlador_caracteristicas.php',{
            method: 'POST',
            body: datos
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='agregada'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Caracteristica guardada...',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_caracteristicas_producto()
                        $('#form-caracteristica').trigger('reset')
                        $('#modal_crear_caracteristica').modal('hide')
                    })
                }
                
            } catch (error){
                console.error(error)
                //console.log(response)
                Swal.fire({
                    icon: 'error',
                    title: 'Opps...',
                    text: 'Error al guardar la talla...'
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
            let funcion = "agregar_caracteristica"
            let datos = new FormData($('#form-caracteristica')[0])
            datos.append("funcion",funcion)
            //console.log(datos)
            agregar_caracteristica(datos)
        }
    });
    $('#form-caracteristica').validate({
        rules: {
            titulo: {
                required: true,
                minlength: 4,
                maxlength: 100
            },
            descripcion: {
                required: true,
                minlength: 4,
                maxlength: 1000
            }
        },
        messages: {
            titulo: {
                required: "Campo obligatorio.",
                minlength: "Mínimo 4 caracteres.",
                maxlength: "Máximo 100 caracteres."
            },
            descripcion: {
                required: "Campo obligatorio.",
                minlength: "Mínimo 4 caracteres.",
                maxlength: "Máximo 1000 caracteres."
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

    async function eliminar_caracteristica(id){
        let funcion = "eliminar_caracteristica"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_caracteristicas.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id='+ id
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

    $(document).on('click','.remover_caracteristica',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        //console.log(id)

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
              confirmButton: 'btn btn-secondary',
              cancelButton: 'btn btn-info mr-2'
            },
            buttonsStyling: false
        })
          
          swalWithBootstrapButtons.fire({
            title: '¿Está seguro de eliminar esta caracteristica?',
            text: "No podrá recuperarla.",
            imageWidth: 100,
            imageHeight: 100,
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_caracteristica(id).then(respuesta=>{
                    //console.log(respuesta)
                    if(respuesta.mensaje=='eliminado'){
                        swalWithBootstrapButtons.fire(
                            'Eliminada!',
                            'Se eliminó la caracteristica',
                            'success'
                        )
                        mostrar_caracteristicas_producto()
                    }
                })
            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado',
                'Continuas con la caracteristica',
                'error'
              )
            }
          })
    })

    async function editar_caracteristica(datos){
        let data = await fetch('/Hathor/Controlador/controlador_caracteristicas.php',{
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
                        title: 'Caracteristica editada.',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_caracteristicas_producto()
                        $('#form-editar_caracteristica').trigger('reset')
                        $('#modal_editar_caracteristica').modal('hide')
                    })
                }else if(respuesta.mensaje=='danger'){
                    Swal.fire({
                        icon: 'warning',
                        title: 'Oops...',
                        text: 'No se han hecho modificaciones.'
                    })
                    $('#modal_editar_caracteristica').modal('hide')
                }else if(respuesta.mensaje=='error_producto'){
                    Swal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: 'Error con la información.'
                    })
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

    $(document).on('click','.editar_caracteristica',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        let titulo = $(elemento).attr('titulo')
        let descripcion = $(elemento).attr('descripcion')
        //console.log(descripcion)

        $('#id_caracteristica_editar').val(id)
        $('#editar_titulo').val(titulo)
        $('#editar_descripcion').val(descripcion)
    })

    $.validator.setDefaults({
        submitHandler: function () {
            //alert('validado')
            let funcion = "editar_caracteristica"
            let datos = new FormData($('#form-editar_caracteristica')[0])
            datos.append("funcion",funcion)
            //console.log(datos)
            editar_caracteristica(datos)
        }
    });
    $('#form-editar_caracteristica').validate({
        rules: {
            editar_titulo: {
                required: true,
                minlength: 4,
                maxlength: 100
            },
            editar_descripcion: {
                required: true,
                minlength: 4,
                maxlength: 1000
            }
        },
        messages: {
            editar_titulo: {
                required: "Campo obligatorio.",
                minlength: "Mínimo 4 caracteres.",
                maxlength: "Máximo 100 caracteres."
            },
            editar_descripcion: {
                required: "Campo obligatorio.",
                minlength: "Mínimo 4 caracteres.",
                maxlength: "Máximo 1000 caracteres."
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