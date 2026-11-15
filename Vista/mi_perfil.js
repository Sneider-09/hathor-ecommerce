$(document).ready(function(){

    moment.locale('es')
    var funcion
    bsCustomFileInput.init();

    carga()
    $('#icono_buscar').hide()
    verificar_sesion()
    //setTimeout(verificar_sesion,2000) 

    $('#departamento').select2({
        placeholder: 'Selecciona un departamento.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })
    $('#municipio').select2({
        placeholder: 'Selecciona un municipio.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })
    $('#fecha_cumple').datetimepicker({
        format: 'DD.MM.YYYY',
        format: 'L',
        maxDate: moment()
    });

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

    async function mostrar_datos_usuario(){
        funcion = "datos_usuario"
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let usuario = JSON.parse(response)
                //console.log(usuario)
                let template = `
                    <div class="widget-user-header" style="background-color: #5eabb2; color: #F2F9F9;">
                        <h3 class="widget-user-username">${usuario.nombre_usuario}</h3>
                        <h5 class="widget-user-desc">${usuario.tipo_usuario}</h5>
                    </div>

                    <div class="widget-user-image">
                        <img class="img-circle elevation-2" src="/Hathor/Recursos/Img/Avatar/${usuario.avatar}" alt="User Avatar">
                    </div>`

                    let precio = Math.round(usuario.total_gastado / 1000) * 1000;
                    let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);

                    if(usuario.tipo_usuario=='Cliente'){
                        template += `
                        <div class="card-footer">
                            <div class="row">
                                <div class="col-sm-6 border-right">
                                    <div class="description-block">
                                        <h5 class="description-header">${precio_formateado}</h5>
                                        <span class="description-text">Gastados</span>
                                    </div>
                                </div>
                                <div class="col-sm-6">
                                    <div class="description-block">
                                        <h5 class="description-header">${usuario.pares_comprados}</h5>
                                        <span class="description-text">Pares</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                    }else{
                        template += `
                            <div class="card-footer">
                                <div class="row">
        
                                </div>
                            </div>
                        `
                    }

                let template_1 = `
                    <div class="card-header border-bottom-0">
                        <strong>Mis datos</strong>
                        <div class="card-tools">`
                        if(usuario.bandera_cumple == 'N'){
                            template_1 += `
                            <button type="button" class="btn btn-tool" data-bs-toggle="modal" data-bs-target="#modal_fecha_cumple">
                                <i class="fa-solid fa-calendar-plus"></i>
                            </button>
                        `
                        }else if(usuario.bandera_cumple == 'Y'){
                            template_1 += `
                            <button type="button" class="btn btn-tool eliminar_fecha_cumple" attrid="${usuario.id_fecha}">
                                <i class="fa-solid fa-calendar-minus"></i>
                            </button>
                        `
                        }
                        template_1 += `
                            <button type="button" class="editar_datos btn btn-tool" data-bs-toggle="modal" data-bs-target="#modal_editar_datos">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                        </div>
                    </div>
                    <div class="card-body pt-0 mt-3">
                        <div class="row">
                            <div class="col-7">
                                <h3 class="lead"><b>${usuario.nombres + ' ' + usuario.apellidos}</b></h3>
                                <ul class="ml-4 mb-0 fa-ul text-muted">
                                    <li class="small"><span class="fa-li"><i class="fa-solid fa-id-badge"></i></span> C.C. <span>${usuario.identificacion}</span></li>
                                    <li class="small"><span class="fa-li"><i class="fa-solid fa-phone"></i></span> Contacto: <span>${usuario.telefono}</span></li>
                                    <li class="small"><span class="fa-li"><i class="fa-solid fa-envelope"></i></span> Correo: <span></span>${usuario.email}</li>`
                            
                            if(usuario.bandera_cumple == 'Y'){
                                template_1 += `
                                    <li class="small"><span class="fa-li"><i class="fa-solid fa-calendar"></i></span> Fecha de cumpleaños: <span></span>${usuario.fecha_cumple}</li>
                                `
                            }

                        template_1 += `
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer">
                        <button class="btn btn-block" data-bs-toggle="modal" data-bs-target="#modal_cambiar_contrasena" style="background-color: #3A7680; color: #ddf0f0;">Cambiar contraseña</button>
                    </div>
                `
                $('#carga_3').hide(500)
                $('#carga_4').hide(500)
                $('#card_usuario').html(template)
                $('#card_datos_personales').html(template_1)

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

    async function selecciona_departamento(){
        funcion = "selecciona_departamento"
        let data = await fetch('/Hathor/Controlador/controlador_departamento.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let departamentos = JSON.parse(response)
                //console.log(departamentos)
                let template = ''
                departamentos.forEach(departamento => {
                    template +=`
                        <option value="${departamento.id}">${departamento.departamento}</option>
                    `
                });
                $('#departamento').html(template)
                $('#departamento').val('').trigger('change')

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

    async function mostrar_direccion(){
        funcion = "mostrar_direcciones"
        let data = await fetch('/Hathor/Controlador/controlador_direcciones.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let direcciones = JSON.parse(response)
                //console.log(direcciones)
                let contador = 0
                let template = `
                    <div class="card-header border-bottom-0">
                        <strong>Direcciones de envío</strong>
                        <div class="card-tools">
                            <button type="button" class="btn btn-tool" data-bs-toggle="modal" data-bs-target="#modal_direcciones">
                                <i class="fa-solid fa-location-dot"></i>
                            </button>
                        </div>
                    </div>
                    <div class="card-body pt-0 mt-3">
                `
                    direcciones.forEach(direccion => {
                        contador++
                        template += `
                            <div class="callout callout-danger">
                                <div class="card-header">
                                    <strong>Dirección ${contador}</strong>
                                    <div class="card-tools">
                                        <button dir_id="${direccion.id}" type="button" class="eliminar_direccion btn btn-tool">
                                            <i class="fas fa-trash-alt"></i>
                                        </button>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <h2 class="lead"><b>${direccion.direccion}</b></h2>
                                    <p class="text-muted text-sm"><b>Referencia: ${direccion.referencia}</p>
                                    <ul class="ml-4 mb-0 fa-ul text-muted">
                                        <li class="small"><span class="fa-li"><i class="fas fa-lg fa-building"></i></span>
                                            ${direccion.departamento}, ${direccion.municipio}
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        `
                    });
                template += `
                    </div>
                `
                $('#carga_5').hide(500)
                $('#card_direcciones').html(template)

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

    async function mostrar_historial(){
        funcion = "mostrar_historial"
        let data = await fetch('/Hathor/Controlador/controlador_historial.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let historiales = JSON.parse(response)
                //console.log(historiales)

                let template = ''
                historiales.forEach(historial => {
                    //console.log(historial)
                    let fecha_moment = moment(historial[0].fecha, 'DD/MM/YYYY')
                    template+=`
                        <div class="time-label">
                            <span style="background-color: #5eabb2; color: #F2F9F9;">
                              ${fecha_moment.format('LL')}
                            </span>
                        </div>
                    `;
                    historial.forEach(historial_atributos => {
                        //console.log(historial_atributos.descripcion)
                        let fecha_1_moment = moment(historial_atributos.fecha+' '+historial_atributos.hora,'DD-MM-YYYY HH:mm:ss')
                        let hora_moment
                        
                        if(historial_atributos.bandera_fecha=='1'){
                            hora_moment = fecha_1_moment.fromNow()
                        }else{
                            hora_moment = fecha_1_moment.format('LLLL')
                        }

                        template+=`
                            <div>
                                ${historial_atributos.m_icono}
    
                                <div class="timeline-item">
                                    <span class="time" style="color: #315159;"><i class="far fa-clock" style="color: #315159;"></i> ${hora_moment}</span>
                                    <h3 class="timeline-header">
                                        ${historial_atributos.th_icono} ${historial_atributos.tipo_historial} en ${historial_atributos.modulo}
                                    </h3>
    
                                    <div class="timeline-body">
                                        ${historial_atributos.descripcion}
                                    </div>
                                </div>
                            </div>
                        `;
                    });
                });
                    template+=`
                        <div>
                            <i class="far fa-clock" style="background-color: #bfe1e2; color: #1a2c32;"></i>
                        </div>
                    `;
                $('#historiales').html(template)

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

    async function mostrar_compras(){
        funcion = "mostrar_compras"
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let historiales = JSON.parse(response)
                //console.log(historiales)

                let template = ''
                historiales.forEach(historial => {
                    //console.log(historial)
                    let fecha_moment = moment(historial[0].fecha, 'DD/MM/YYYY')
                    template+=`
                        <div class="time-label">
                            <span style="background-color: #5eabb2; color: #F2F9F9;">
                              ${fecha_moment.format('LL')}
                            </span>
                        </div>
                    `;
                    historial.forEach(historial_atributos => {
                        //console.log(historial_atributos.descripcion)
                        let fecha_1_moment = moment(historial_atributos.fecha+' '+historial_atributos.hora,'DD-MM-YYYY HH:mm:ss')
                        let hora_moment
                        
                        if(historial_atributos.bandera_fecha=='1'){
                            hora_moment = fecha_1_moment.fromNow()
                        }else{
                            hora_moment = fecha_1_moment.format('LLLL')
                        }

                        let precio_formateado
                        if(historial_atributos.precio_descuento!="0"){
                            let descuento =Math.round(historial_atributos.precio_descuento / 1000) * 1000;
                            precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);
                        }else{
                            let precio = Math.round(historial_atributos.precio / 1000) * 1000;
                            precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);
                        }

                    

                        template+=`
                            <div>
                                <i class="fas fa-basket-shopping" style="background-color: #bfe1e2; color: #1a2c32;"></i>

                                <div class="timeline-item">
                                    <span class="time" style="color: #315159;"><i class="far fa-clock" style="color: #315159;"></i> ${hora_moment}</span>
                                    <h3 class="timeline-header">
                                        <img src="/Hathor/Recursos/Img/Productos/${historial_atributos.imagen}" class="img-size-50 img-circle mr-3">
                                            
                                        <span class="username">
                                            <a href="/Hathor/${historial_atributos.url}" style="color: #1a2c32;">${historial_atributos.titulo}:</a>
                                        </span>
                                        COP${precio_formateado}
                                    </h3>

                                    <div class="timeline-body">
                                        <img class="img-size-50 img-circle mr-3" src="/Hathor/Recursos/Img/Tienda/${historial_atributos.imagen_tienda}" alt="user image">
                                        <span class="username" style="color: #1a2c32;">
                                            <strong>${historial_atributos.nombre_tienda}:</strong>
                                        </span>
                                        <span class="description">${historial_atributos.descripcion_tienda} - ${historial_atributos.direccion_tienda}</span>
                                    </div>
                                </div>
                            </div>
                        `;
                    });
                });
                    template+=`
                        <div>
                            <i class="far fa-clock" style="background-color: #bfe1e2; color: #1a2c32;"></i>
                        </div>
                    `;
                $('#compras').html(template)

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
                    $('#active_nav_perfil').addClass('active')

                    mostrar_datos_usuario()
                    mostrar_historial()

                    if(sesion.tipo_usuario==3){
                        numero_pedidos()
                    }

                    mostrar_compras()
                    selecciona_departamento()
                    contadores()

                    cerrar_carga()

                    if(sesion.tipo_usuario!=5){
                        $('#carrito').hide()
                        $('#favorito').hide()
                        $('#notificacion').hide()
                        $('#btn_mis_compras').hide()
                        $('#card_carga_c').hide()
                        //errar_carga()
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

    async function guardar_direccion(id_municipio,direccion,referencia){
        let data = await fetch('/Hathor/Controlador/controlador_direcciones.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&id_municipio=' + id_municipio + '&&direccion=' + direccion + '&&referencia=' + referencia
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='guardada'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Su dirección ha sido guardada.',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        $('#form-direccion').trigger('reset')
                        $('#departamento').val('').trigger('change')
                        mostrar_historial()
                        mostrar_direccion()
                    })
                }else if(respuesta.mensaje=='error'){
                    Swal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: 'No se permiten alteraciones a los datos del sistema.'
                    })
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

    async function eliminar_direccion(id){
        funcion = "eliminar_direccion"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_direcciones.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&id=' + id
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
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Error en el sistema...'
                })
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

    async function editar_datos(datos){
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            body: datos
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='editado'){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Datos editados..',
                        showConfirmButton: false,
                        timer: 1000
                    }).then(function(){
                        verificar_sesion()  
                        mostrar_datos_usuario()
                        mostrar_historial()
                    })
                }else if(respuesta.mensaje=='danger'){
                    Swal.fire({
                        icon: 'warning',
                        title: 'Oops...',
                        text: 'No hay ningun cambio en tus datos, intenta nuevamente.'
                    })
                }

            } catch (error){
                console.error(error)
                //console.log(response)   
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Error en el sistema...'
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

    async function cambiar_contrasena(funcion,contrasena_actual,contrasena_nueva){
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&contrasena_actual=' + contrasena_actual + '&&contrasena_nueva=' + contrasena_nueva
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=="cambio"){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Cambio de contraseña completado...',
                        showConfirmButton: false,
                        timer: 2500
                    }).then(function(){
                        $('#form-contrasena').trigger('reset')
                        mostrar_historial()
                    })
                }else if(respuesta.mensaje=="error"){
                    Swal.fire({
                        icon: 'warning',
                        title: 'Oops...',
                        text: 'Ingresa tu contraseña actual e intenta nuevamente.'
                    })
                }

            } catch (error){
                console.error(error)
                //console.log(response)   
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Error en el sistema...'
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

    async function guardar_fecha_cumple(funcion,fecha_cumple){
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&fecha_cumple=' + fecha_cumple
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=="guardada"){
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Se agregó la fecha de cumpleaños',
                        showConfirmButton: false,
                        timer: 2500
                    }).then(function(){
                        $('#form-cumple').trigger('reset')
                        $('#modal_fecha_cumple').modal('hide');
                        mostrar_historial()
                        mostrar_datos_usuario()
                    })
                }else if(respuesta.mensaje=="error"){
                    Swal.fire({
                        icon: 'warning',
                        title: 'Oops...',
                        text: 'Intente nuevamente.'
                    })
                }

            } catch (error){
                console.error(error)
                //console.log(response)   
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Error en el sistema...'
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

    async function eliminar_fecha_cumple(id_fecha){
        funcion = "eliminar_fecha_cumple"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&id_fecha=' + id_fecha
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
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Error en el sistema...'
                })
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
    $(document).on('click','.eliminar_fecha_cumple',(e)=>{
        //console.log('Detectado')
        let elemento = $(this)[0].activeElement
        //console.log(elemento)
        let id_fecha = $(elemento).attr('attrid')
        //console.log(id_fecha)

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: 'btn btn-secondary',
                cancelButton: 'btn btn-info mr-2'
            },
            buttonsStyling: false
          })
          
          swalWithBootstrapButtons.fire({
            title: 'Está a punto de eliminar su fecha de cumpleaños.',
            text: "Podrá agregarla nuevamente cuando lo necesite.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_fecha_cumple(id_fecha).then(respuesta=>{
                    if(respuesta.mensaje=="eliminada"){
                        swalWithBootstrapButtons.fire(
                            'Eliminada!',
                            'Se eliminó la fecha de cumpleaños.',
                            'success'
                        )
                        mostrar_historial()
                        mostrar_datos_usuario()
                    }else if(respuesta.mensaje=="error"){
                        swalWithBootstrapButtons.fire(
                            'Advertencia!',
                            'Alteración de datos.',
                            'warning'
                        )
                    }
                })

            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado!',
                'No se ha eliminado su fecha de cumpleaños.',
                'error'
              )
            }
          })
    })

    $('#form-direccion').submit(e=>{
        funcion = 'guardar_direccion'
        let id_municipio = $('#municipio').val()
        let direccion = $('#direccion').val()
        let referencia = $('#referencia').val()

        guardar_direccion(id_municipio,direccion,referencia)
        e.preventDefault() 
    })

    $('#departamento').change(async function(){
        let id_departamento = $('#departamento').val()

        if(id_departamento==null){
            id_departamento=''
        }

        funcion = "selecciona_municipio"
        let data = await fetch('/Hathor/Controlador/controlador_municipio.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&id_departamento=' + id_departamento
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                if(response!='error'){
                    let municipios = JSON.parse(response)
                    //console.log(municipios)
                    let template = ''
    
                    municipios.forEach(municipio => {
                        template +=`
                            <option value="${municipio.id}">${municipio.municipio}</option>
                        `
                    });
                    $('#municipio').html(template)
                    $('#municipio').val('').trigger('change')
                }else{
                    $('#departamento').html('')
                    $('#municipio').html('')
                    Swal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: 'Se detectaron alteraciones en el sistema, recargue la página.'
                    })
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
    })

    $(document).on('click','.eliminar_direccion',(e)=>{
        //console.log('Detectado')
        let elemento = $(this)[0].activeElement
        //console.log(elemento)
        let id = $(elemento).attr('dir_id')
        //console.log(id)

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
              confirmButton: 'btn btn-success m-3',
              cancelButton: 'btn btn-danger'
            },
            buttonsStyling: false
          })
          
          swalWithBootstrapButtons.fire({
            title: 'Está a punto de eliminar esta dirección',
            text: "¿Está seguro?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_direccion(id).then(respuesta=>{
                    if(respuesta.mensaje=="eliminada"){
                        swalWithBootstrapButtons.fire(
                            'Eliminada!',
                            'La dirección se removió de tu perfil.',
                            'success'
                        )
                        mostrar_direccion()
                        mostrar_historial()
                    }else if(respuesta.mensaje=="error"){
                        swalWithBootstrapButtons.fire(
                            'Advertencia!',
                            'Alteración de datos.',
                            'warning'
                        )
                    }
                })

            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado!',
                'La dirección está a salvo.',
                'error'
              )
            }
          })
    })

    $(document).on('click','.editar_datos',async (e)=>{
        funcion = "datos_usuario"
        
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let usuario = JSON.parse(response)
                //console.log(usuario)

                $('#editar_nombres').val(usuario.nombres)
                $('#editar_apellidos').val(usuario.apellidos)
                $('#editar_identificacion').val(usuario.identificacion)
                $('#editar_telefono').val(usuario.telefono)
                $('#editar_email').val(usuario.email)

            } catch (error){
                console.error(error)
                //console.log(response)   
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Error en el sistema...'
                })
            }
        }else{
            Swal.fire({
                icon: 'error',
                title: data.statusText,
                text: 'Error de código ' + data.status
            })
        }
    })
    $.validator.setDefaults({
        submitHandler: function () {
            funcion="editar_datos"
            let datos = new FormData($('#form-datos')[0])
            datos.append("funcion",funcion)
            editar_datos(datos)
        }
    });
    jQuery.validator.addMethod("letras",
    function(value,element){
        let espacio = value.replace(/ /g, "")
        return /^[A-Za-z]+$/.test(espacio)
    },
    "Solo se admiten letras.");
    $('#form-datos').validate({
        rules: {
            editar_email:{
              required: true,
              email: true
            },
            editar_nombres: {
              required: true,
              letras: true
            },
            editar_apellidos: {
              required: true,
              letras: true
            },
            editar_identificacion: {
              required: true,
              digits: true,
              minlength: 8,
              maxlength: 10
            },
            editar_telefono: {
              required: true,
              digits: true,
              minlength: 10,
              maxlength: 10
            }
        },
        messages: {
            editar_email: {
              required: "Campo obligatorio.",
              email: "Revisa tu dirección de correo."
            },
            editar_nombres: {
              required: "Campo obligatorio."
            },
            editar_apellidos: {
              required: "Campo obligatorio."
            },
            editar_identificacion: {
              required: "Campo obligatorio.",
              digits: "Solo se admiten números",
              minlength: "Mínimo 8 caracteres.",
              maxlength: "Máximo 10 caracteres."
            },
            editar_telefono: {
              required: "Campo obligatorio.",
              digits: "Solo se admiten números",
              minlength: "Mínimo 10 caracteres.",
              maxlength: "Máximo 10 caracteres."
            },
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

    $.validator.setDefaults({
        submitHandler: function () {
            funcion = "cambiar_contrasena"
            let contrasena_actual = $('#contrasena_actual').val()
            let contrasena_nueva = $('#contrasena_nueva').val()
            cambiar_contrasena(funcion,contrasena_actual,contrasena_nueva)
        }
    });
    $('#form-contrasena').validate({
        rules: {
            contrasena_actual: {
              required: true,
              minlength: 8,
              maxlength: 20
            },
            contrasena_nueva: {
                required: true,
                minlength: 8,
                maxlength: 20
              },
            confirmar_contraseña: {
              required: true,
              equalTo: "#contrasena_nueva"
            }
        },
        messages: {
            contrasena_actual: {
              required: "Campo obligatorio.",
              minlength: "Mínimo 8 caracteres.",
              maxlength: "Máximo 20 caracteres."
            },
            contrasena_nueva: {
                required: "Campo obligatorio.",
                minlength: "Mínimo 8 caracteres.",
                maxlength: "Máximo 20 caracteres."
              },
            confirmar_contraseña: {
              required: "Campo obligatorio.",
              equalTo: "Las contraseñas no coinciden."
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

    $.validator.setDefaults({
        submitHandler: function () {
            funcion = "guardar_fecha_cumple"
            let fecha_cumple = $('#fecha_cumple').val()
            //console.log(fecha_cumple)
            guardar_fecha_cumple(funcion,fecha_cumple)
        }
    });
    $('#form-cumple').validate({
        rules: {
            fecha_cumple: {
              required: true
            }
        },
        fecha_cumple: {
            contrasena_actual: {
              required: "Campo obligatorio."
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