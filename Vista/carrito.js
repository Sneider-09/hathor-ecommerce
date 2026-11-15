$(document).ready(function(){

    $('#icono_buscar').hide()
    carga()
    verificar_sesion()
    moment.locale('es')
    //setTimeout(verificar_sesion,2000) 

    $('#direccion_envio').select2({
        placeholder: 'Selecciona donde desea recibir su compra.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })

    async function mostrar_notificaciones(){
        funcion = "mostrar_notificaciones"
        let data = await fetch('/Hathor/Controlador/controlador_notificaciones.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion 
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let notificaciones = JSON.parse(response)
                //console.log(notificaciones)

                let template_menu = ''
                let template = `
                    <a class="nav-link" data-toggle="dropdown" href="#">
                `
                    if(notificaciones.length==0){
                        template+=`
                            <i class="fas fa-bell" style="color: #bfe1e2;"></i>
                        `
                        template_menu+=`
                            Notificaciones
                        `
                    }else{
                        template+=`
                            <i class="fas fa-bell" style="color: #bfe1e2;"></i>
                            <span class="badge badge-light navbar-badge" style="background-color: #5eabb2; color: #F2F9F9;">${notificaciones.length}</span>
                        `
                        template_menu+=`
                            Notificaciones <span class="badge badge-danger" style="background-color: #5eabb2; color: #F2F9F9;">${notificaciones.length}</span>
                        `
                    }
                template += `
                    </a>
                    <div class="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                `
                $('#nav_cont_noti').html(template_menu)

                //template += ``
                template += `
                    <span class="dropdown-item dropdown-header">${notificaciones.length} Notificaciones</span>
                `

                notificaciones.forEach(notificacion => {

                    let fecha_moment_noti = moment(notificacion.fecha,'DD-MM-YYYY')
                    let hora_moment_noti = moment(notificacion.hora,'HH:mm:ss');
                    
                    let fecha_hora_moment_noti
                    if(notificacion.bandera_fecha=='1'){
                        fecha_hora_moment_noti = hora_moment_noti.fromNow()
                    }else{
                        fecha_hora_moment_noti = fecha_moment_noti.format('LL')
                    }

                    template += `
                        <div class="dropdown-divider"></div>
                        <a href="/Hathor/${notificacion.url_1}&&noti=${notificacion.id}" class="dropdown-item">
                            <div class="media">
                                <img src="/Hathor/Recursos/Img/Productos/${notificacion.imagen}" class="img-size-50 img-circle mr-3">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        ${notificacion.titulo}
                                    </h3>
                                    <p class="text-sm">${notificacion.asunto}</p>
                                    <p class="text-sm text-muted">${notificacion.contenido}</p>
                                    <span class="float-right text-muted text-sm">${fecha_hora_moment_noti}</span>
                                </div>
                            </div>
                        </a>
                        <div class="dropdown-divider"></div>
                    `
                });

                template += `
                        <a href="/Hathor/Vista/notificaciones.php" class="dropdown-item dropdown-footer">Ver todas las notificaciones.</a>
                    </div>
                `
                $('#notificacion').html(template)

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

    async function mostrar_favoritos(){
        funcion = "mostrar_favoritos"
        let data = await fetch('/Hathor/Controlador/controlador_favoritos.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion 
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let favoritos = JSON.parse(response)
                //console.log(favoritos)

                let template_menu = ''
                let template = `<a id="numero_favorito" class="nav-link" data-toggle="dropdown" href="#">`
                    if(favoritos.length==0){
                        template+=`
                            <i class="fas fa-heart-circle-check" style="color: #bfe1e2;"></i>
                        `
                        template_menu+=`
                            Favoritos
                        `
                    }else{
                        template+=`
                            <i class="fas fa-heart-circle-check" style="color: #bfe1e2;"></i>
                            <span class="badge badge-light navbar-badge" style="background-color: #5eabb2; color: #F2F9F9;">${favoritos.length}</span>
                        `
                        template_menu+=`
                            Favoritos <span class="badge badge-danger" style="background-color: #315159; color: #F2F9F9;">${favoritos.length}</span>
                        `
                    }
                template +=`
                    </a>
                    <div class="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                `
                $('#nav_cont_fav').html(template_menu)

                //template += ``
                template += `
                    <span class="dropdown-item dropdown-header">${favoritos.length} Favoritos</span>
                `

                favoritos.forEach(favorito => {

                    let fecha_moment_fav = moment(favorito.fecha,'DD-MM-YYYY')
                    let hora_moment_fav = moment(favorito.hora,'HH:mm:ss');
                    
                    let fecha_hora_moment_fav
                    if(favorito.bandera_fecha=='1'){
                        fecha_hora_moment_fav = hora_moment_fav.fromNow()
                    }else{
                        fecha_hora_moment_fav = fecha_moment_fav.format('LL')
                    }

                    let precio_formateado
                    if(favorito.precio_descuento!="0"){
                        let descuento =Math.round(favorito.precio_descuento / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);
                    }else{
                        let precio = Math.round(favorito.precio / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);
                    }

                    template += `
                        <div class="dropdown-divider"></div>
                        <a href="/Hathor/${favorito.url}" class="dropdown-item">
                            <div class="media">
                                <img src="/Hathor/Recursos/Img/Productos/${favorito.imagen}" class="img-size-50 img-circle mr-3">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        ${favorito.titulo}
                                    </h3>
                                    <p class="text-sm text-muted">COP${precio_formateado}</p>
                                    <span class="float-right text-muted text-sm">${fecha_hora_moment_fav}</span>
                                </div>
                            </div>
                        </a>
                        <div class="dropdown-divider"></div>
                    `
                });

                template += `
                        <a href="/Hathor/Vista/favoritos.php" class="dropdown-item dropdown-footer">Ver todos los favoritos.</a>
                    </div>
                `
                $('#favorito').html(template)
                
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

    async function mostrar_carrito(){
        funcion = "mostrar_carrito"
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion 
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let carritos = JSON.parse(response)
                //console.log(favoritos)

                let template_menu = ''
                let template = `<a id="numero_carrito" class="nav-link" data-toggle="dropdown" href="#">`
                    if(carritos.length==0){
                        template+=`
                            <i class="fa-solid fa-cart-arrow-down" style="color: #bfe1e2;"></i>
                        `
                        template_menu+=`
                            Carrito
                        `
                    }else{
                        template+=`
                            <i class="fa-solid fa-cart-arrow-down" style="color: #bfe1e2;"></i>
                            <span class="badge badge-light navbar-badge" style="background-color: #5eabb2; color: #F2F9F9;">${carritos.length}</span>
                        `
                        template_menu+=`
                            Carrito <span class="badge badge-danger" style="background-color: #315159; color: #F2F9F9;">${carritos.length}</span>
                        `
                    }
                template +=`
                    </a>
                    <div class="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                `
                $('#nav_cont_car').html(template_menu)

                //template += ``
                template += `
                    <span class="dropdown-item dropdown-header">${carritos.length} En Tu Carrito</span>
                `

                carritos.forEach(carrito => {

                    let fecha_moment_fav = moment(carrito.fecha,'DD-MM-YYYY')
                    let hora_moment_fav = moment(carrito.hora,'HH:mm:ss');
                    
                    let fecha_hora_moment_fav
                    if(carrito.bandera_fecha=='1'){
                        fecha_hora_moment_fav = hora_moment_fav.fromNow()
                    }else{
                        fecha_hora_moment_fav = fecha_moment_fav.format('LL')
                    }

                    let precio_formateado
                    if(carrito.precio_descuento!="0"){
                        let descuento =Math.round(carrito.precio_descuento / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);
                    }else{
                        let precio = Math.round(carrito.precio / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);
                    }

                    template += `
                        <div class="dropdown-divider"></div>
                        <a href="/Hathor/${carrito.url}" class="dropdown-item">
                            <div class="media">
                                <img src="/Hathor/Recursos/Img/Productos/${carrito.imagen}" class="img-size-50 img-circle mr-3">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        ${carrito.titulo}
                                    </h3>
                                    <p class="text-sm text-muted">COP${precio_formateado}</p>
                                    <span class="float-right text-muted text-sm">${fecha_hora_moment_fav}</span>
                                </div>
                            </div>
                        </a>
                        <div class="dropdown-divider"></div>
                    `
                });

                template += `
                        <a href="/Hathor/Vista/carrito.php" class="dropdown-item dropdown-footer">Mi carrito de compras.</a>
                    </div>
                `
                $('#carrito').html(template)
                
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
                    <li class="nav-item" id="nav_productos" style="color:#1A2C32;">
                        <a id="active_nav_productos" class="nav-link" href="/Hathor/Vista/Productos/inventario.php" role="button">
                            <i class="nav-icon fas fa-store" style="color: #315159;"></i> 
                            <p id="nav_cont_prod" style="color:#1A2C32;"> 
                                Catálogo
                            </p>
                        </a>
                    </li>
                    <!-- /.Catalogo -->
      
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
                    mostrar_notificaciones()
                    mostrar_favoritos()
                    mostrar_carrito()
                    mostrar_menu_superior(sesion)
                    mostrar_menu_izquierdo(sesion)
                    $('#active_nav_carrito').addClass('active')
                    mostrar_todos_carrito()
                    mostrar_metodos_pago()
                    mostrar_carrito_pagado()
                    contadores()

                    cerrar_carga()

                    if(sesion.tipo_usuario!=5){
                        location.href = '/Hathor/'
                        cerrar_carga()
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

    async function mostrar_todos_carrito(){
        funcion = "mostrar_todos_carrito"
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let carritos = JSON.parse(response)
                //console.log(carritos)
                let template_car = ''
                let mostrar_car = []
                carritos.forEach(carrito => {

                    let fecha_car = moment(carrito.fecha,'DD/MM/YYYY')
                    let hora_car = moment(carrito.hora,'HH:mm:ss')

                    let fecha_hora_car
                    if(carrito.bandera_fecha=='1'){
                        fecha_hora_car = hora_car.fromNow()
                    }else{
                        fecha_hora_car = fecha_car.format('LL')
                    }

                    let precio_formateado
                    if(carrito.precio_descuento!="0"){
                        let descuento =Math.round(carrito.precio_descuento / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);
                    }else{
                        let precio = Math.round(carrito.precio / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);
                    }

                    let precio =Math.round(carrito.precio / 1000) * 1000;
                    precio_sin_descuento = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);

                    template_car = ''
                    template_car += `
                        <div class="row">
                            <div class="col-sm-1 text-center">
                                <button type="button" class="btn eliminar_carrito" attrid="${carrito.id}" id_producto_tienda="${carrito.id_producto_tienda}">
                                    <i class="fa-solid fa-trash-can" style="color: #315159;"></i>
                                </button>
                            </div>

                            <div class="col-sm-6">
                                <a href="/Hathor/${carrito.url}" class="dropdown-item">
                                    <div class="media">
                                        <img src="/Hathor/Recursos/Img/Productos/${carrito.imagen}" class="img-size-50 img-circle mr-3">
                                        <div class="media-body">
                                            <h3 class="dropdown-item-title">
                                                ${carrito.titulo}
                                            </h3>`

                                            if(carrito.descuento!=0){
                                                template_car+=`
                                                    </br>
                                                    <span class="text-muted small" style="text-decoration: line-through">COP${precio_sin_descuento}</span>
                                                    <span class="text-muted small"> - ${carrito.descuento}%</span>
                                                `
                                            }
                                            template_car += `
                                            <h5 class="" style="color:#34616a;">COP${precio_formateado}</h5>
                                            <span class="float-right text-muted text-sm">${fecha_hora_car}</span>
                                        </div>
                                    </div>
                                </a>
                            </div>

                            
                            <div class="col-sm-2 text-center">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        Talla
                                    </h3>
                                    <p class="text-sm text-muted">${carrito.talla}</p>
                                </div>
                            </div>

                            <div class="col-sm-2 text-center">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        Pares
                                    </h3>
                                    <p class="text-sm text-muted">${carrito.pares}</p>
                                </div>
                            </div>`

                            if(carrito.estado=="A"){
                                template_car += `

                                `
                            }else if(carrito.estado=="P"){
                                template_car += `
                                    <div class="col-sm-1 text-center">
                                        <div class="media-body">
                                            <h3 class="dropdown-item-title">
                                            <span class="badge" style="background-color:#5eabb2; color:#F2F9F9;">Pagado</span>
                                            </h3>
                                        </div>
                                    </div>
                                `  
                            }else if(carrito.estado=="E" && carrito.guia!='NA'){
                                template_car += `
                                    <div class="col-sm-1 text-center">
                                        <a class="btn" style="background-color: #3A7680; color: #bfe1e2;" 
                                                href="/Hathor/Recursos/Img/Guias/${carrito.guia}" download='${carrito.guia}' target="_blank" type="button">
                                            Guía
                                        </a>
                                    </div>
                                `  
                            }else if(carrito.estado=="V"){
                                template_car += `
                                    <div class="col-sm-1 text-center">
                                        <h3 class="dropdown-item-title">
                                            Estado
                                        </h3>
                                        <p class="text-sm text-muted">Entregado</p>
                                    </div>
                                `  
                            }
                        template_car +=`</div>`

                    mostrar_car.push({celda: template_car})
                });

                $('#car').DataTable( {
                    data: mostrar_car,
                    "aaSorting": [],
                    "searching": true,
                    "scrollX": true,
                    "autoWidth": false,
                    "responsive":true,
                    columns: [
                        { data: 'celda' }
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

    async function mostrar_carrito_pagado(){
        funcion = "mostrar_carrito_pagado"
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let carritos = JSON.parse(response)
                //console.log(carritos)
                let template_car_pagado = ''
                let template_pagado = []
                carritos.forEach(carrito => {

                    let fecha_car = moment(carrito.fecha,'DD/MM/YYYY')
                    let hora_car = moment(carrito.hora,'HH:mm:ss')

                    let fecha_hora_car
                    if(carrito.bandera_fecha=='1'){
                        fecha_hora_car = hora_car.fromNow()
                    }else{
                        fecha_hora_car = fecha_car.format('LL')
                    }

                    let precio_formateado
                    if(carrito.precio_descuento!="0"){
                        let descuento =Math.round(carrito.precio_descuento / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);
                    }else{
                        let precio = Math.round(carrito.precio / 1000) * 1000;
                        precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);
                    }
                    template_car_pagado = ''
                    template_car_pagado += `
                        <div class="row">

                            <div class="col-sm-6">
                                <a href="/Hathor/${carrito.url}" class="dropdown-item">
                                    <div class="media">
                                        <img src="/Hathor/Recursos/Img/Productos/${carrito.imagen}" class="img-size-50 img-circle mr-3">
                                        <div class="media-body">
                                            <h3 class="dropdown-item-title">
                                                ${carrito.titulo}
                                            </h3>
                                            <p class="text-sm text-muted">COP${precio_formateado}</p>
                                            <span class="float-right text-muted text-sm">${fecha_hora_car}</span>
                                        </div>
                                    </div>
                                </a>
                            </div>

                            
                            <div class="col-sm-2 text-center">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        Talla
                                    </h3>
                                    <p class="text-sm text-muted">${carrito.talla}</p>
                                </div>
                            </div>

                            <div class="col-sm-2 text-center">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        Pares
                                    </h3>
                                    <p class="text-sm text-muted">${carrito.pares}</p>
                                </div>
                            </div>

                            <div class="col-sm-2 text-center">
                                <div class="media-body">
                                    <h3 class="dropdown-item-title">
                                        Número de pedido
                                    </h3>
                                    <p class="text-sm text-muted">${carrito.numero_pedido}</p>
                                </div>
                            </div>
                        </div>`

                    template_pagado.push({celda: template_car_pagado})
                });

                $('#pag').DataTable( {
                    data: template_pagado,
                    "aaSorting": [],
                    "searching": true,
                    "scrollX": true,
                    "autoWidth": false,
                    "responsive":true,
                    columns: [
                        { data: 'celda' }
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

    async function mostrar_metodos_pago(){
        funcion = "mostrar_metodos_pago"
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let totales = JSON.parse(response)
                //console.log(totales)

                let template_total = ''

                let subtotal =Math.round(totales[0].subtotal / 1000) * 1000;
                subtotal_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(subtotal);

                let total =Math.round(totales[0].total / 1000) * 1000;
                total_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(total);

                let descuento =Math.round(totales[0].descuento / 1000) * 1000;
                descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);

                let iva =Math.round(totales[0].iva / 1000) * 1000;
                iva_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(iva);

                let total_pagar =Math.round(totales[0].total_pagar / 1000) * 1000;
                total_pagar_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(total_pagar);

                template_total +=`
                    <div class="invoice p-3 mb-3">
                        <div class="row">
                            <div class="col-6">
                                <p class="lead">Escanee el siguiente código para hacer su pago:</p>
                                <img src="/Hathor/Recursos/Img/Iconos/QRNequi.jpg" alt="Nequi" width="250px" height="250px">
        
                                <p class="text-muted well well-sm shadow-none" style="margin-top: 10px;">
                                    Recuerde que para procesar su pedido deberá enviar el comprobante de pago 
                                    correspondiente.
                                </p>
                            </div>

                            <div class="col-6">
                                <p class="lead">Valor acumulado</p>
            
                                <div class="table-responsive">
                                    <table class="table">
                                        <tbody>
                                        <tr>
                                            <th style="width:50%">Subtotal:</th>
                                            <td id="total">COP${total_formateado}</td>
                                        </tr>
                                        <tr>
                                            <th style="width:50%">IVA 19%:</th>
                                            <td id="total">COP${iva_formateado}</td>
                                        </tr>
                                        <tr>
                                            <th style="width:50%">Total:</th>
                                            <td>COP${total_pagar_formateado}</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div class="card-footer">
                                    <button class="pagar btn btn-block" data-bs-toggle="modal" data-bs-target="#modal_pagar_articulo" style="background-color: #3A7680; color: #ddf0f0;"
                                        nombre_tienda="${totales[0].nombre_tienda}"
                                        direccion="${totales[0].direccion_tienda}"
                                        img="${totales[0].imagen_tienda}"
                                        subtotal="COP${total_formateado}"
                                        iva="COP${iva_formateado}"
                                        total="COP${total_pagar_formateado}">
                                        Pagar
                                    </button>
                                </div>
                            </div>
                            </div>

                            <div class="col-6">

                            </div>
                        </div>
                    </div>
                `


                $('#carga_total').hide(500)
                $('#metodos_pago').html(template_total)
                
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

    async function eliminar_carrito(id_carrito,id_producto_tienda){
        funcion = "eliminar_carrito"
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id_carrito=' + id_carrito + '&&id_producto_tienda=' + id_producto_tienda
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let eliminar = JSON.parse(response)
                //console.log(eliminar)
                if(eliminar.mensaje=="carrito_eliminado"){
                    toastr.success('Se retiró el producto de su carrito de compras.') 
                }else if(eliminar.mensaje=="error"){
                    toastr.error('Por favor, no modifique datos del sistema.') 
                }
                mostrar_carrito()
                mostrar_todos_carrito()
                mostrar_metodos_pago()

            } catch (error){
                //console.error(error)
                //console.log(response)
                toastr.error('Falla en el sistema.') 
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    }

    $(document).on('click','.eliminar_carrito',(e)=>{
        let elemento = $(this)[0].activeElement
        //console.log(elemento)
        let id = $(elemento).attr('attrid')
        let id_producto_tienda = $(elemento).attr('id_producto_tienda')
        //console.log(id)

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
              confirmButton: 'btn btn-secondary',
              cancelButton: 'btn btn-info mr-2'
            },
            buttonsStyling: false
          })
          
          swalWithBootstrapButtons.fire({
            title: '¿Está seguro de eliminar este producto de su carrito de compras?',
            text: "No podrá recuperarlo.",
            imageWidth: 100,
            imageHeight: 100,
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_carrito(id,id_producto_tienda).then(respuesta=>{
                    //console.log(respuesta)
                    if(respuesta.mensaje=='carrito_eliminado'){
                        swalWithBootstrapButtons.fire(
                            'Eliminado!',
                            'Se eliminó del carrito',
                            'success'
                        )
                        mostrar_todos_carrito()
                        mostrar_carrito()
                    }
                })
            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado',
                'Continua comprando',
                'error'
              )
            }
          })
    })

    async function guardar_pago(datos){
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            body: datos
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='pago_creado'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Pago Guardado',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        mostrar_carrito()
                        mostrar_todos_carrito()
                        mostrar_carrito_pagado()
                        mostrar_metodos_pago()
                        $('#form-pago').trigger('reset')
                    })
                }
                
            } catch (error){
                console.error(error)
                //console.log(response)
                Swal.fire({
                    icon: 'error',
                    title: 'Opps...',
                    text: 'Error al enviar el pago, intente nuevamente.'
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
            let funcion = "guardar_pago"
            let datos = new FormData($('#form-pagar')[0])
            datos.append("funcion",funcion)
            guardar_pago(datos)
        }
    });
    $('#form-pagar').validate({
        rules: {
            img_comprobante: {
              required: true,
              extension: "png|jpg|jpeg|pdf"
            }
        },
        messages: {
            img_comprobante: {
              required: "Campo obligatorio.",
              extension: "Solo se admiten formatos:pdf, png, jpg ó jpeg "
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

    $(document).on('click','.pagar',(e)=>{
        let elemento = $(this)[0].activeElement;

        let nombre_tienda = $(elemento).attr('nombre_tienda')
        let direccion = $(elemento).attr('direccion')
        let subtotal = $(elemento).attr('subtotal')
        let iva = $(elemento).attr('iva')
        let total = $(elemento).attr('total')
        let img = $(elemento).attr('img')

        $('#widget_tienda').text(nombre_tienda)
        $('#widget_dirección').text(direccion)
        $('#widget_subtotal').text(subtotal)
        $('#widget_iva').text(iva)
        $('#widget_total').text(total)
        $('#widget_imagen').attr('src','/Hathor/Recursos/Img/Tienda/'+img)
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