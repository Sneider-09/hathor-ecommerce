$(document).ready(function(){
    
    $('#icono_inicio').hide()
    var funcion
    carga()
    verificar_sesion()
    moment.locale('es')
    //setTimeout(verificar_sesion,1000);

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
                    mostrar_notificaciones()
                    mostrar_favoritos()
                    mostrar_carrito()
                    mostrar_menu_superior(sesion)
                    mostrar_menu_izquierdo(sesion)
                    mostrar_icono_filtros()
                    contadores()

                    if(sesion.tipo_usuario!=5){
                        $('#carrito').hide()
                        $('#favorito').hide()
                        $('#notificacion').hide()
                        cerrar_carga()
                    }

                    if(sesion.tipo_usuario==3){
                        numero_pedidos()
                    }
                    
                }else{
                    //Sin iniciar sesion
                    mostrar_icono_filtros()
                    mostrar_menu_superior()
                    mostrar_menu_izquierdo()
                }
                //setTimeout(mostrar_productos,2000)
                mostrar_productos()

                cerrar_carga()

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

    async function mostrar_productos(){
        funcion = "mostrar_productos"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let productos = JSON.parse(response)
                console.log(productos)
                let template=''
                productos.forEach(producto => {
                    let precio = Math.round(producto.precio / 1000) * 1000;
                    let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);

                    let descuento =Math.round(producto.precio_descuento / 1000) * 1000;
                    let descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);
                    

                    template+=`
                        <div class="col-sm-2">
                            <div class="card">
                                <div class="card-body">
                                    <div class="row">
                                        <div class="col-sm-12" style="width: 200px; height: 200px;">
                                            <img src="/Hathor/Recursos/Img/Productos/${producto.imagen}" class="img-fluid align-self-center" style="width: 100%; height: 100%;">
                                        </div>
                                        <div class="col-sm-12">
                                            <span class="text-muted float-left">${producto.marca}</span></br>
                                            <a class="nombre_producto" href="/Hathor/Vista/descripcion_productos.php?producto=${producto.producto}&&id=${producto.id}">${producto.producto}</a></br>
                    `
                                if(producto.calificacion!=0){
                                    for (let index = 0; index < producto.calificacion; index++) {
                                        template+=`
                                            <i class="fas fa-star" style="color:#5eabb2;"></i>
                                        `
                                    }
                                    let estrellas_vacias = 5-producto.calificacion
                                    for (let index = 0; index < estrellas_vacias; index++) {
                                        template+=`
                                            <i class="far fa-star" style="color:#5eabb2;"></i>
                                        `
                                    }
                                }
                                    if(producto.descuento!=0){
                                        template+=`
                                            </br>
                                            <span class="text-muted small" style="text-decoration: line-through">COP${precio_formateado}</span>
                                            <span class="text-muted small"> - ${producto.descuento}%</span>
                                        `
                                    }
                                    template+=`
                                            </br>
                                            <h5 class="" style="color:#34616a;">COP${descuento_formateado}</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                });
                $('#carga_productos').hide(500)
                $('#productos').html(template)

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

    function mostrar_icono_filtros(){
        let template = ''
        //template = ``
        template+=`


            <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" data-toggle="dropdown" style="color: #bfe1e2;" title="Filtrar">
                <i class="fas fa-filter" style="color: #bfe1e2;"></i>
            </a>
            <div class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                <h6 class="dropdown-header"><i class="fas fa-star"></i> Categorias</h6>
                <button class="filtro_categoria dropdown-item" filtrar="Tenis"> Tenis</button>
                <button class="filtro_categoria dropdown-item" filtrar="Zapatillas"> Zapatillas</button>

                <div class="dropdown-divider"></div>
                <h6 class="dropdown-header"><i class="fas fa-cog"></i> Subcategorias</h6>
                <button class="filtro_subcategoria dropdown-item" filtrar="Hombre"> Hombre</button>
                <button class="filtro_subcategoria dropdown-item" filtrar="Mujer"> Mujer</button>
                <button class="filtro_subcategoria dropdown-item" filtrar="Niños"> Niños</button>
                
                <div class="dropdown-divider"></div>
                <button class="filtro_subcategoria dropdown-item" filtrar="Todo"><i class="fas fa-user-group"></i> Todo</button>
            </div>
        `
        $('#icono_filtros').html(template)
    }

    async function mostrar_productos_subcategoria(subcategoria){
        funcion = "mostrar_productos"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let productos = JSON.parse(response)
                //console.log(productos)
                let template=''
                productos.forEach(producto => {
                    if(producto.subcategoria==subcategoria){
                        //console.log(producto.producto)
                        let precio = Math.round(producto.precio / 1000) * 1000;
                        let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);

                        let descuento = Math.round(producto.precio_descuento / 1000) * 1000;
                        let descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);

                        template+=`
                            <div class="col-sm-2">
                                <div class="card">
                                    <div class="card-body">
                                        <div class="row">
                                            <div class="col-sm-12">
                                                <img src="/Hathor/Recursos/Img/Productos/${producto.imagen}" class="img-fluid">
                                            </div>
                                            <div class="col-sm-12">
                                                <span class="text-muted float-left">${producto.marca}</span></br>
                                                <a class="nombre_producto" href="/Hathor/Vista/descripcion_productos.php?producto=${producto.producto}&&id=${producto.id}">${producto.producto}</a></br>
                        `
                                    if(producto.calificacion!=0){
                                        for (let index = 0; index < producto.calificacion; index++) {
                                            template+=`
                                                <i class="fas fa-star" style="color:#5eabb2;"></i>
                                            `
                                        }
                                        let estrellas_vacias = 5-producto.calificacion
                                        for (let index = 0; index < estrellas_vacias; index++) {
                                            template+=`
                                                <i class="far fa-star" style="color:#5eabb2;"></i>
                                            `
                                        }
                                    }
                                        if(producto.descuento!=0){
                                            template+=`
                                                </br>
                                                <span class="text-muted" style="text-decoration: line-through">${precio_formateado}</span>
                                                <span class="text-muted"> - ${producto.descuento}%</span>
                                            `
                                        }
                                        template+=`
                                                </br>
                                                <h5 style="color:#34616a;">COP${descuento_formateado}</h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `
                    }
                });
                $('#carga_productos').hide(500)
                $('#productos').html(template)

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

    $(document).on('click','.filtro_subcategoria',(e)=>{
        let elemento = $(this)[0].activeElement
        let filtrar = $(elemento).attr('filtrar')
        //console.log(categoria)
        if(filtrar=="Todo"){
            //console.log(categoria)
            location.href = '/Hathor/'
        }else{
            //console.log('categoria')
            mostrar_productos_subcategoria(filtrar)
        }
    })

    async function mostrar_productos_categoria(categoria){
        funcion = "mostrar_productos"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let productos = JSON.parse(response)
                //console.log(productos)
                let template=''
                productos.forEach(producto => {
                    if(producto.categoria==categoria){
                        //console.log(producto.producto)
                        let precio = Math.round(producto.precio / 1000) * 1000;
                        let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);

                        let descuento = Math.round(producto.precio_descuento / 1000) * 1000;
                        let descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);

                        template+=`
                            <div class="col-sm-2">
                                <div class="card">
                                    <div class="card-body">
                                        <div class="row">
                                            <div class="col-sm-12">
                                                <img src="/Hathor/Recursos/Img/Productos/${producto.imagen}" class="img-fluid">
                                            </div>
                                            <div class="col-sm-12">
                                                <span class="text-muted float-left">${producto.marca}</span></br>
                                                <a class="nombre_producto" href="/Hathor/Vista/descripcion_productos.php?producto=${producto.producto}&&id=${producto.id}">${producto.producto}</a></br>
                        `
                                    if(producto.calificacion!=0){
                                        for (let index = 0; index < producto.calificacion; index++) {
                                            template+=`
                                                <i class="fas fa-star" style="color:#5eabb2;"></i>
                                            `
                                        }
                                        let estrellas_vacias = 5-producto.calificacion
                                        for (let index = 0; index < estrellas_vacias; index++) {
                                            template+=`
                                                <i class="far fa-star" style="color:#5eabb2;"></i>
                                            `
                                        }
                                    }
                                        if(producto.descuento!=0){
                                            template+=`
                                                </br>
                                                <span class="text-muted" style="text-decoration: line-through">${precio_formateado}</span>
                                                <span class="text-muted"> - ${producto.descuento}%</span>
                                            `
                                        }
                                        template+=`
                                                </br>
                                                <h5 style="color:#34616a;">COP${descuento_formateado}</h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `
                    }
                });
                $('#carga_productos').hide(500)
                $('#productos').html(template)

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

    $(document).on('click','.filtro_categoria',(e)=>{
        let elemento = $(this)[0].activeElement
        let filtrar = $(elemento).attr('filtrar')
        //console.log(categoria)
        if(filtrar=="Todo"){
            //console.log(categoria)
            location.href = '/Hathor/'
        }else{
            //console.log('categoria')
            mostrar_productos_categoria(filtrar)
        }
    })
 
    async function buscar_productos(buscar){
        funcion = "buscar_productos"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion + '&&buscar=' + buscar
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let productos = JSON.parse(response)
                //console.log(productos)
                let template=''
                if(productos!=''){
                    productos.forEach(producto => {
                        let precio = Math.round(producto.precio / 1000) * 1000;
                        let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);

                        let descuento = Math.round(producto.precio_descuento / 1000) * 1000;
                        let descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);

                        template+=`
                            <div class="col-sm-2">
                                <div class="card">
                                    <div class="card-body">
                                        <div class="row">
                                            <div class="col-sm-12">
                                                <img src="/Hathor/Recursos/Img/Productos/${producto.imagen}" class="img-fluid">
                                            </div>
                                            <div class="col-sm-12">
                                                <span class="text-muted float-left">${producto.marca}</span></br>
                                                <a class="nombre_producto" href="/Hathor/Vista/descripcion_productos.php?producto=${producto.producto}&&id=${producto.id}">${producto.producto}</a></br>
                        `
                                    if(producto.calificacion!=0){
                                        for (let index = 0; index < producto.calificacion; index++) {
                                            template+=`
                                                <i class="fas fa-star" style="color:#5eabb2;"></i>
                                            `
                                        }
                                        let estrellas_vacias = 5-producto.calificacion
                                        for (let index = 0; index < estrellas_vacias; index++) {
                                            template+=`
                                                <i class="far fa-star" style="color:#5eabb2;"></i>
                                            `
                                        }
                                    }
                                        if(producto.descuento!=0){
                                            template+=`
                                                </br>
                                                <span class="text-muted small" style="text-decoration: line-through">COP${precio_formateado}</span>
                                                <span class="text-muted small"> - ${producto.descuento}%</span>
                                            `
                                        }
                                        template+=`
                                                </br>
                                                <h5 style="color:#34616a;">COP${descuento_formateado}</h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `
                    });
                    cerrar_carga('','success')
                }else{
                    cerrar_carga('','success')
                    template+=`<h3><i class="fas fa-exclamation-triangle text-warning"></i> Oops! No hay coincidencias para tu busqueda.</h3>`
                }
                    //$('#carga_productos').hide(500)
                $('#productos').html(template)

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

    $('#form_busqueda').submit(e=>{
        let buscar = $('#buscar').val()
        //console.log(buscar);
        carga('Buscando...')
        buscar_productos(buscar)
        e.preventDefault() 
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