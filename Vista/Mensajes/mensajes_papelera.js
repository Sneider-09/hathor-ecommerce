$(document).ready(function(){

    carga()
    $('#icono_buscar').hide()
    verificar_sesion()    
    moment.locale('es')
    
    $('#modal_redactar_mensaje').modal({
        backdrop: "static",
        keyboard: false
    })

    $('#para').select2({
        placeholder: '¿Para quién es este correo?',
        language: {
            noResults: function(){
                return "Sin resultados"
            },
            searching: function(){
                return "Buscando"
            }
        }
    })
    //setTimeout(verificar_sesion,2000) 

    async function numero_pedidos(){
        funcion = "mostrar_pedidos"
        let data = await fetch('/Hathor/Controlador/controlador_pedidos.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion 
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let pedidos = JSON.parse(response)
                //console.log(favoritos)

                let template_menu = ''
                let template = `<a id="numero_pedidos" class="nav-link" data-toggle="dropdown" href="#">`
                    if(pedidos.length==0){
                        template+=`
                            <i class="fa-solid fa-cash-register" style="color: #bfe1e2;"></i>
                        `
                        template_menu+=`
                            Pedidos
                        `
                    }else{
                        template+=`
                            <i class="fa-solid fa-cash-register" style="color: #bfe1e2;"></i>
                            <span class="badge badge-light navbar-badge" style="background-color: #5eabb2; color: #F2F9F9;">${pedidos.length}</span>
                        `
                        template_menu+=`
                            Pedidos <span class="badge badge-danger" style="background-color: #5eabb2; color: #F2F9F9;">${pedidos.length}</span>
                        `
                    }
                template +=`
                    </a>
                    <div class="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                `
                $('#nav_cont_pedidos').html(template_menu)
                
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

    async function mostrar_destinatarios(){
        funcion = "mostrar_destinatarios"
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let destinatarios = JSON.parse(response)
                //console.log(destinatarios)
                let template=''

                destinatarios.forEach(destinatario => {
                    template+=`
                        <option value=${destinatario.id}>${destinatario.nombre_completo}</option>
                    `
                });
                $('#para').html(template)
                $('#para').val('').trigger('change')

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
                    //Sesion iniciada
                    $('#avatar_menu').attr('src','/Hathor/Recursos/Img/Avatar/'+sesion.avatar)
                    $('#usuario_menu').text(sesion.nombre_usuario)
                    mostrar_destinatarios()
                    mostrar_menu_superior(sesion)
                    mostrar_menu_izquierdo(sesion)
                    $('#active_nav_mensajes').addClass('active')
                    mostrar_mensajes_papelera()
                    contadores()
                    numero_pedidos()

                    if(sesion.tipo_usuario==5){
                        location.href = '/Hathor/'
                    }

                    cerrar_carga()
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

    async function mostrar_mensajes_papelera(){
        funcion = "mostrar_mensajes_papelera"
        let data = await fetch('/Hathor/Controlador/controlador_destino.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let mensajes = JSON.parse(response)
                //console.log(mensajes)
                $('#mensajes_papelera').DataTable( {
                    data: mensajes,
                    "aaSorting": [],
                    "searching": true,
                    "scrollX": false,
                    "autoWidth": false,
                    "responsive":true,
                    "processing":true,
                    columns: [
                        { 
                            "render":function(data,type,datos,meta){
                                return `<div class="icheck-danger">
                                            <input class="select" type="checkbox" value="${datos.id}">
                                            <label for="check1"></label>
                                        </div>
                                        `
                            }
                        },
                        {
                            "render":function(data,type,datos,meta){
                                if(datos.favorito=='1'){
                                    return `<i class="fas fa-star" style="color: #315159;"></i>`
                                }else{
                                    return `<i class="far fa-star" style="color: #315159;"></i>`
                                }
                            }
                        },
                        {
                            "render":function(data,type,datos,meta){
                                if(datos.abierto=='0'){
                                    return `<a id="${datos.id}" asunto="${datos.asunto}" favorito="${datos.favorito}" de_para="${datos.de_para}" class="enviar_info_modal" href="" data-bs-toggle="modal" data-bs-target="#modal_ver_mensaje_eliminado" style="color: #1a2c32"><strong>${datos.de_para}</strong></a>`
                                }else{
                                    return `<a id="${datos.id}" asunto="${datos.asunto}" favorito="${datos.favorito}" de_para="${datos.de_para}" class="enviar_info_modal" href="" data-bs-toggle="modal" data-bs-target="#modal_ver_mensaje_eliminado" style="color: #1a2c32">${datos.de_para}</a>`
                                }
                            }
                        },
                        {
                            "render":function(data,type,datos,meta){
                                if(datos.abierto=='0'){
                                    return `<a id="${datos.id}" asunto="${datos.asunto}" favorito="${datos.favorito}" de_para="${datos.de_para}" class="enviar_info_modal" href="" data-bs-toggle="modal" data-bs-target="#modal_ver_mensaje_eliminado" style="color: #1a2c32"><strong>${datos.asunto}</strong></a>`
                                }else{
                                    return `<a id="${datos.id}" asunto="${datos.asunto}" favorito="${datos.favorito}" de_para="${datos.de_para}" class="enviar_info_modal" href="" data-bs-toggle="modal" data-bs-target="#modal_ver_mensaje_eliminado" style="color: #1a2c32">${datos.asunto}</a>`
                                }
                            }
                        },
                        {
                            "render":function(data,type,datos,meta){
                                let fecha_papelera = moment(datos.fecha+' '+datos.hora,'DD-MM-YYYY HH:mm:ss')
                                let hora_papelera = moment(datos.hora,'HH:mm:ss')
            
                                let fecha_hora_papelera
                                if(datos.bandera_fecha=='1'){
                                    fecha_hora_papelera = hora_papelera.fromNow()
                                }else{
                                    fecha_hora_papelera = fecha_papelera.format('LLL')
                                }
                                return fecha_hora_papelera;
                            }
                        },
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

    async function eliminar_mensajes_definitivamente(eliminados){
        funcion = "eliminar_mensajes_definitivamente"
        let data = await fetch('/Hathor/Controlador/controlador_destino.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&eliminados=' + JSON.stringify(eliminados) 
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='success'){
                    toastr.success('Sección de mensajes eliminados.','Eliminados')
                    mostrar_mensajes_papelera()
                }

            } catch (error){
                console.error(error)
                //console.log(response) 
                if(response=='error'){
                    toastr.error('Algunos mensajes no se eliminaron.','Error')
                    mostrar_mensajes_papelera()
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
    
    //Enable check and uncheck all functionality
    $('.checkbox-toggle').click(function() {
        var clicks = $(this).data('clicks')
        let inactivo = $('.checkbox-toggle').hasClass('inactivo')
        let activo = $('.checkbox-toggle').hasClass('activo')
        /*console.log('Inactivo',inactivo)
        console.log('Activo',activo)
        console.log('..................')*/

        if (clicks) {
            //Uncheck all checkboxes
            if(inactivo==true){
                $('.checkbox-toggle').removeClass('inactivo').addClass('activo')
                $('.mailbox-messages input[type=\'checkbox\']').prop('checked', true)
                $('.checkbox-toggle .far.fa-square').removeClass('fa-square').addClass('fa-check-square')
            }else{
                $('.checkbox-toggle').removeClass('activo').addClass('inactivo')
                $('.mailbox-messages input[type=\'checkbox\']').prop('checked', false)
                $('.checkbox-toggle .far.fa-check-square').removeClass('fa-check-square').addClass('fa-square')
            }

        } else {
            //Check all checkboxes
            if(inactivo==false){
                $('.checkbox-toggle').removeClass('activo').addClass('inactivo')
                $('.mailbox-messages input[type=\'checkbox\']').prop('checked', false)
                $('.checkbox-toggle .far.fa-check-square').removeClass('fa-check-square').addClass('fa-square')
            }else{
                $('.checkbox-toggle').removeClass('inactivo').addClass('activo')
                $('.mailbox-messages input[type=\'checkbox\']').prop('checked', true)
                $('.checkbox-toggle .far.fa-square').removeClass('fa-square').addClass('fa-check-square')
            }
        }
        $(this).data('clicks', !clicks)
    })
    
    $('#mensajes_papelera').on('draw.dt',function(){
        $('.checkbox-toggle').removeClass('activo').addClass('inactivo')
        $('.mailbox-messages input[type=\'checkbox\']').prop('checked', false)
        $('.checkbox-toggle .far.fa-check-square').removeClass('fa-check-square').addClass('fa-square')
    })

    $('.eliminar_mensajes').click(function(){
        let seleccionados = $('.select')
        let eliminados = []
        //console.log(seleccionados)
        $.each(seleccionados, function(index, input){
            //console.log($(input))
            if($(input).prop('checked')==true){
                //console.log($(input).val())
                eliminados.push($(input).val())
            }
        })

        if(eliminados.length != 0){
            //console.log(eliminados)
            eliminar_mensajes_definitivamente(eliminados)
        }else{
            //console.log('Sin elementos seleccionados')
            toastr.warning('Seleccione un mensaje','No se eliminó')
        }
    })

    async function restaurar_mensajes(eliminados){
        funcion = "restaurar_mensajes"
        let data = await fetch('/Hathor/Controlador/controlador_destino.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&eliminados=' + JSON.stringify(eliminados) 
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='success'){
                    toastr.success('Sección de mensajes restaurados.','Restaurados')
                    mostrar_mensajes_papelera()
                    contadores()
                }

            } catch (error){
                console.error(error)
                //console.log(response) 
                if(response=='error'){
                    toastr.error('Algunos mensajes no se restauraron.','Error')
                    mostrar_mensajes_papelera()
                    contadores()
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

    $('.restaurar_mensajes').click(function(){
        let seleccionados = $('.select')
        let eliminados = []
        //console.log(seleccionados)
        $.each(seleccionados, function(index, input){
            //console.log($(input))
            if($(input).prop('checked')==true){
                //console.log($(input).val())
                eliminados.push($(input).val())
            }
        })

        if(eliminados.length != 0){
            //console.log(eliminados)
            restaurar_mensajes(eliminados)
        }else{
            //console.log('Sin elementos seleccionados')
            toastr.warning('Seleccione un mensaje','No se eliminó')
        }
    })

    $('.actualizar_mensajes').click(function(){
        toastr.info('Sección de mensajes actualizada.','Actualizado')
        mostrar_mensajes_papelera()
        contadores()
    })

    async function redactar_mensaje(datos){
        let data = await fetch('/Hathor/Controlador/controlador_mensaje.php',{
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
                    toastr.success('Mensaje enviado.','Enviado')
                    $('#form-mensaje').trigger('reset')
                    $('#para').val('').trigger('change')
                    $('#modal_redactar_mensaje').modal('hide')
                }

            } catch (error){
                console.error(error)
                //console.log(response) 
                if(response=='error'){
                    toastr.error('No se permiten alterar la información.','Error')
                    mostrar_mensajes_recibidos()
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

    $.validator.setDefaults({
        submitHandler: function () {
            //alert('validado')
            let funcion = "redactar_mensaje"
            let datos = new FormData($('#form-mensaje')[0])
            datos.append("funcion",funcion)
            redactar_mensaje(datos)
        }
    });
    $('#form-mensaje').validate({
        rules: {
            para: {
              required: true
            },
            asunto: {
                required: true
            },
            contenido: {
                required: true
            },
        },
        messages: {
            para: {
              required: "Campo obligatorio."
            },
            asunto: {
                required: "Campo obligatorio."
            },
            contenido: {
              required: "Campo obligatorio.",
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

    $('#cerrar_modal_redactar_mensaje').click(function(){
        $('#form-mensaje').trigger('reset')
        $('#para').val('').trigger('change')
    })

    async function obtener_contenido_mensaje(id){
        funcion = "obtener_contenido_mensaje"
        let data = await fetch('/Hathor/Controlador/controlador_destino.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&id=' + id
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                $('#contenido_modal').html(respuesta.contenido)

            } catch (error){
                console.error(error)
                //console.log(response) 
                if(response=='error'){
                    toastr.error('Error del sistema.','Error')
                    //mostrar_mensajes_papelera()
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

    $(document).on('click', '.enviar_info_modal',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        let asunto = $(elemento).attr('asunto')
        let favorito = $(elemento).attr('favorito')
        let de_para = $(elemento).attr('de_para')
        obtener_contenido_mensaje(id)
        //console.log(id, asunto, favorito, de_para)

        $('#asunto_modal').text(asunto)
        $('#de_para_modal').text(de_para)

        let template = `
            <div class="mailbox-controls with-border text-center">
                    <button id="${id}" type="button" class="eliminar_mensaje_definitivamente btn" class="btn" style="background-color: #ddf0f0; color: #1a2c32;">
                        <i class="far fa-trash-alt"></i> Eliminar
                    </button>

                    <button id="${id}" type="button" class="restaurar_mensaje btn" class="btn" style="background-color: #ddf0f0; color: #1a2c32;">
                        <i class="fas fa-trash-restore"></i> Restaurar
                    </button>
                <div class="h4 float-right mr-2">
            `
            if(favorito=="1"){
                template+=`
                    <i data-id="${id}" class="nofav fas fa-star" style="color: #315159;"></i>
                `
            }else{
                template+=`
                    <i data-id="${id}" class="nofav far fa-star" style="color: #315159;"></i>
                `
            }
            template+=`
                </div>
            </div>
        `
        $('#botones_papelera').html(template)
    })

    async function eliminar_mensaje_definitivamente(id){
        funcion = "eliminar_mensaje_definitivamente"
        let data = await fetch('/Hathor/Controlador/controlador_destino.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&id=' + id 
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
                        title: 'Se eliminó el mensaje.',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_mensajes_papelera()
                        $('#modal_ver_mensaje_eliminado').modal('hide')
                    })
                }

            } catch (error){
                console.error(error)
                //console.log(response) 
                if(response=='error'){
                    toastr.error('No se permiten alteraciones en la plataforma.','Error')
                }else{
                    toastr.error('Error al eliminar.','Error')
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

    $(document).on('click', '.eliminar_mensaje_definitivamente',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        //console.log(id)
        eliminar_mensaje_definitivamente(id)
    })

    async function restaurar_mensaje(id){
        funcion = "restaurar_mensaje"
        let data = await fetch('/Hathor/Controlador/controlador_destino.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&id=' + id 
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
                        title: 'Se restauró el mensaje.',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_mensajes_papelera()
                        contadores()
                        $('#modal_ver_mensaje_eliminado').modal('hide')
                    })
                }

            } catch (error){
                console.error(error)
                //console.log(response) 
                if(response=='error'){
                    toastr.error('No se permiten alteraciones en la plataforma.','Error')
                }else{
                    toastr.error('Error al eliminar.','Error')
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

    $(document).on('click', '.restaurar_mensaje',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        //console.log(id)
        restaurar_mensaje(id)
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
                        <i class="fas fa-inbox" style="color: #315159;"></i> Recibidos
                        <span class="badge float-right" style="background-color: #315159; color: #F2F9F9;">${contadores.contador_mensaje}</span>
                    `

                    template_1 = `
                        Mensajes <span class="badge" style="background-color: #315159; color: #F2F9F9;">${contadores.contador_mensaje}</span>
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