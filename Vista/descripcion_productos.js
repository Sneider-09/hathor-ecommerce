$(document).ready(function(){

    carga()
    $('#icono_buscar').hide()
    moment.locale('es')
    //setTimeout(verificar_sesion,2000)
    verificar_sesion()
    //template = ``
    let contadorCampos = 1;

    $('#cantidad_elegida').select2({
        placeholder: '¿Cuantos pares de esta talla comprará?.',
        language:{
            noResults: function(){
                return "Sin resultados"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })

    $('#talla_elegida').select2({
        placeholder: '¿Que talla comprará?',
        language: {
            noResults: function(){
                return "Sin resultados"
            },
            searching: function(){
                return "Buscando"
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
                    selecciona_talla()
                    contadores()

                    if(sesion.tipo_usuario!=5){
                        $('#carrito').hide()
                        $('#favorito').hide()
                        $('#notificacion').hide()
                        cerrar_carga()
                    }

                }else{
                    //Sin iniciar sesion
                    mostrar_menu_superior()
                    mostrar_menu_izquierdo()
                }
                //setTimeout(mostrar_productos,2000)
                verificar_productos()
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

    function imagenes_producto(producto){
        //console.log(producto)

        let template_img = ''
        if(producto.imagenes.length>0){
            template_img+=`
                <div class="row">
                    <div class="col-4 col-sm-3">
            `
            producto.imagenes.forEach(imagen => {
                //console.log(imagen)
                template_img+=`
                        <button prod_img="${imagen.nombre_imagen}" class="imagen_cambio product-image-thumb">
                            <img src="/Hathor/Recursos/Img/Productos/${imagen.nombre_imagen}">
                        </button>
                `
            });
            template_img+=`
                    </div>
                    <div class="col-8 zoom" id="ex1" style="cursor: zoom-in; width: 70%;">
                        <img id="imagen_principal" src="/Hathor/Recursos/Img/Productos/${producto.imagenes[0].nombre_imagen}" data-zoom="${producto.imagenes[0].nombre_imagen}" class="img-fluid image">
                    </div>
                </div>
            `
        }else{
            template_img+=`
                <div class="col-12 zoom" id="ex2" style="cursor: zoom-in; width: 70%;">
                    <img id="imagen_principal" src="/Hathor/Recursos/Img/Productos/${producto.imagen}" data-zoom="${producto.imagen}" class="product-image img-fluid">
                </div>
            `
        }
        $('#carga_3').hide(500)
        $('#imagenes').html(template_img)
        $('#ex1').zoom();
        $('#ex2').zoom();
    }

    async function favorito(){
        funcion = "favorito"
        let data = await fetch('/Hathor/Controlador/controlador_favoritos.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let producto = JSON.parse(response)
                //console.log(producto)

                let template_fav = ''
                //template_fav = ``
                if(producto.usuario_sesion!=''){
                    if(producto.estado_favorito==''){
                        template_fav = `
                            ${producto.producto}
                            <button type="button" id_favorito="${producto.id_favorito}" estado_favorito="${producto.estado_favorito}" class="btn bandera_favorito">
                                <i class="fas fa-heart fa-lg" style="color:#315159;"></i>
                            </button>
                        `
                    }else{
                        if(producto.estado_favorito=='I'){
                            template_fav = `
                                ${producto.producto}
                                <button type="button" id_favorito="${producto.id_favorito}" estado_favorito="${producto.estado_favorito}" class="btn bandera_favorito">
                                    <i class="fas fa-heart fa-lg" style="color:#315159;"></i>
                                </button>
                            `
                        }else{
                            template_fav = `
                                ${producto.producto}
                                <button type="button" id_favorito="${producto.id_favorito}" estado_favorito="${producto.estado_favorito}" class="btn bandera_favorito">
                                    <i class="fas fa-heart-circle-check" style="color:#3A7680;"></i>
                                </button>
                            `
                        }
                    }
                }else{
                    template_fav += `${producto.producto}`
                }

                $('#producto').html(template_fav)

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

    function mostrar_precio_calificacion(producto){
        let template_precio = ''
        if(producto.calificacion!=0){
            for (let index = 0; index < producto.calificacion; index++) {
                template_precio+=`
                    <i class="fas fa-star" style="color:#5eabb2;"></i>
                `
            }
            let estrellas_vacias = 5-producto.calificacion
            for (let index = 0; index < estrellas_vacias; index++) {
                template_precio+=`
                    <i class="far fa-star" style="color:#5eabb2;"></i>
                `
            }
        }

        let precio = Math.round(producto.precio / 1000) * 1000;
        let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(precio);

        let descuento = Math.round(producto.precio_descuento / 1000) * 1000;
        let descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(descuento);

        if(producto.descuento!=0){
            template_precio+=`
                </br>
                <span class="text-muted" style="text-decoration: line-through">COP${precio_formateado}</span>
                <span class="text-muted"> - ${producto.descuento}%</span>
            `
        }
        template_precio+=`
            <h4 style="color:#34616a;">COP${descuento_formateado}</h4>

            <i class="fas fa-circle-info" style="color: #315159;"></i>
            <span class="ml-1">Garantía de: ${producto.garantia}</span> <br>
        `

        if(producto.disponible <= 0){
            template_precio+=`
            <i class="fas fa-shoe-prints" style="color: #315159;"></i>
            <span class="ml-1">AGOTADO</span> <br>
            `
        }else{
            template_precio+=`
            <i class="fas fa-shoe-prints" style="color: #315159;"></i>
            <span class="ml-1">Pares disponibles: ${producto.disponibles}</span> <br>
            `
        }

        template_precio+=`
            <i class="fas fa-store" style="color: #315159;"></i>
            <span class="ml-1">Reclama en: ${producto.direccion_tienda}</span>
        `

        
        $('#precio').html(template_precio)
    }

    function informacion_tienda(producto){
        let template = ``
        template += `
            <h2 class="mb-0">
                <span class="text-muted ml-1">${producto.tienda}</span>
            

            `
            if(producto.calificacion_tienda!=0){
                for (let index = 0; index < producto.calificacion_tienda; index++) {
                    template += `
                        <i class="fas fa-star" style="color:#5eabb2;"></i>
                    `
                }
                let estrellas_vacias = 5-producto.calificacion_tienda
                for (let index = 0; index < estrellas_vacias; index++) {
                    template += `
                        <i class="far fa-star" style="color:#5eabb2;"></i>
                    `
                }
            }
            template += `
            </h2>

            <div class="mt-2 product-share">
                <a href="https://instagram.com/diamondshoes_19?igshid=OGQ5ZDc2ODk2ZA==" class="text-gray" target="_blank" rel="noopener noreferrer">
                    <img src="/Hathor/Recursos/Img/Iconos/instagram.png" alt="Instagram" width="30px" height="35px">
                </a>

                <a href="https://www.tiktok.com/@diamondsshoes2023" class="text-gray" target="_blank" rel="noopener noreferrer">
                    <img src="/Hathor/Recursos/Img/Iconos/tik-tok.png" alt="Tik Tok" width="30px" height="35px">
                </a>

                
            </div>
        `
        $('#nombre_tienda').text(producto.tienda)
        $('#tienda').html(template)
    }

    async function mostrar_tallas_producto(){
        funcion = "mostrar_tallas"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let tallas = JSON.parse(response)
                //console.log(tallas)
                let template = ''
                let template_select = ''
                if(tallas.length!=0){
                    tallas.forEach(talla => {

                        if(talla.tipo_usuario==0){
                            template += `
                            <span class="btn btn-app seleccionar_talla mensaje_talla_sin_sesion">
                                <i class="fas fa-shoe-prints" style="font-size: 16px; color: #315159;"></i> 
                                <span style="font-size: 18px;">${talla.talla}</span>
                            </span>
                            `
                        }else if(talla.tipo_usuario==5){
                            template += `
                            <span class="btn btn-app seleccionar_talla" data-talla="${talla.id}" data-numero="${talla.talla}" data-bs-toggle="modal" data-bs-target="#agregar_tallas_carrito">
                                <i class="fas fa-shoe-prints" style="font-size: 16px; color: #315159;"></i> 
                                <span style="font-size: 18px;">${talla.talla}</span>
                            </span>
                        `
                        }else if(talla.tipo_usuario!=5 && talla.tipo_usuario!=0){
                            template += `
                            <span class="btn btn-app seleccionar_talla mensaje_talla_con_sesion">
                                <i class="fas fa-shoe-prints" style="font-size: 16px; color: #315159;"></i> 
                                <span style="font-size: 18px;">${talla.talla}</span>
                            </span>
                            `
                        }



                        template_select+=`
                            <option value=${talla.id}>${talla.talla}</option>
                        `
                    });
                }

                $('#talla_elegida').html(template_select)
                $('#talla_elegida').val('').trigger('change')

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

    async function selecciona_talla(){
        funcion = "mostrar_tallas"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let tallas = JSON.parse(response)
                //console.log(tallas)
                let template=''

                tallas.forEach(talla => {
                    template+=`
                        <option value=${talla.id}>${talla.talla}</option>
                    `
                });
                $('#talla_elegida').html(template)
                $('#talla_elegida').val('').trigger('change')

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

    async function selecciona_nueva_talla(nueva_talla,nueva_cantidad){
        funcion = "mostrar_tallas"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let tallas = JSON.parse(response)
                //console.log(tallas)
                let template=''

                tallas.forEach(talla => {
                    template+=`
                        <option value=${talla.id}>${talla.talla}</option>
                    `
                });
                $('#'+nueva_talla).html(template)
                $('#'+nueva_talla).val('').trigger('change')


                $('#'+nueva_talla).change(async function(){
                    let id_talla = $('#'+nueva_talla).val()
            
                    if(id_talla==null){
                        id_talla=''
                    }
            
                    funcion = "selecciona_cantidad"
                    let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
                        method: 'POST',
                        headers: {'Content-Type':'application/x-www-form-urlencoded'},
                        body: 'funcion=' + funcion + '&&id_talla=' + id_talla
                    })
            
                    if(data.ok==true){
                        let response = await data.text();
                        //console.log(response)
                        try{
                            if(response!='error'){
                                let tallas = JSON.parse(response)
                                let template = ''
                
                                tallas.forEach(talla => {
                                    //console.log(talla.disponible)
                                    for(var i = 1; i <= talla.disponible; i++) {
                                        template +=`
                                            <option value="${i}">${i}</option>
                                        `
                                    }
                                });
                                $('#'+nueva_cantidad).html(template)
                                $('#'+nueva_cantidad).val('').trigger('change')
                            }else{
                                $('#'+nueva_talla).html('')
                                $('#'+nueva_cantidad).html('')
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

    $('#talla_elegida').change(async function(){
        let id_talla = $('#talla_elegida').val()

        if(id_talla==null){
            id_talla=''
        }

        funcion = "selecciona_cantidad"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&id_talla=' + id_talla
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                if(response!='error'){
                    let tallas = JSON.parse(response)
                    let template = ''
    
                    tallas.forEach(talla => {
                        //console.log(talla.disponible)
                        for(var i = 1; i <= talla.disponible; i++) {
                            template +=`
                                <option value="${i}">${i}</option>
                            `
                        }
                    });
                    $('#cantidad_elegida').html(template)
                    $('#cantidad_elegida').val('').trigger('change')
                }else{
                    $('#talla_elegida').html('')
                    $('#cantidad_elegida').html('')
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

    $(document).on('click', '.seleccionar_talla', function (e) {
        let id_talla = $(this).attr('data-talla');

        $('#talla_elegida').val(id_talla).trigger('change')
        $('#talla_elegida').prop("disabled",true)

        // Elimina la clase 'seleccionada' de todas las tallas
        $('.seleccionar_talla').removeClass('seleccionada');
        // Agrega la clase 'seleccionada' a la talla clicada
        $(this).addClass('seleccionada');
        // Agrega la opción de talla seleccionada al atributo 'talla_seleccionada' del botón "Agregar al carrito"
        $('.agregar_carrito').attr('talla_seleccionada', id_talla);
    });

    $(document).on('click', '#agregar_campos', function (e) {
       //console.log("OTRA TALLA")
        var limiteCampos = 5
        var nueva_talla = generarCadenaUnicaTalla()
        var nueva_cantidad = generarCadenaUnicaCantidad()
        var campo = generarCadenaUnicaCampo()
        /*console.log(nueva_talla)
        console.log(nueva_cantidad)
        console.log(campo)*/

        if (contadorCampos < limiteCampos) {

            var nuevosCampos = `
                <div class="row clon" id="${campo}">
                    <div class="form-group col-6">
                        <div class="form-group mb-3">
                            <button type="button" class="eliminar_campo btn btn-tool" data-campo="${campo}">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                            <label for="${nueva_talla}">Talla</label>
                            <select name="${nueva_talla}" id="${nueva_talla}" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                        </div>
                    </div>

                    <div class="form-group col-6">
                        <div class="form-group mb-3">
                            <label for="${nueva_cantidad}">Cantidad</label>
                            <select id="${nueva_cantidad}" name="${nueva_cantidad}" class="form-control select2-info" data-dropdown-css-class="select2-info" style="width: 100%" required></select>
                        </div>
                    </div>
                </div>
            `;

            // Agregar los nuevos campos al formulario
            $('#tallasForm').append(nuevosCampos)
            contadorCampos++;
            //console.log(nueva_talla+' '+nueva_cantidad)
            $('#' + nueva_cantidad).select2({
                placeholder: '¿Cuantos pares de esta talla comprará?.',
                language:{
                    noResults: function(){
                        return "Sin resultados"
                    },
                    searching: function(){
                        return "Buscando..."
                    }
                }
            })
        
            $('#' + nueva_talla).select2({
                placeholder: '¿Que talla comprará?',
                language: {
                    noResults: function(){
                        return "Sin resultados"
                    },
                    searching: function(){
                        return "Buscando"
                    }
                }
            })

            selecciona_nueva_talla(nueva_talla,nueva_cantidad)


        } else {
            toastr.warning('Se ha alcanzado el limite de campos')
        }
    });

    $(document).on('click', '.eliminar_campo', function (e) {
        var campoId = $(this).data('campo');
        $('#' + campoId).remove();
        contadorCampos--
    });

    function capturarValores() {
        var valores = [];
    
        // Recorre cada conjunto de campos clonados
        $("#tallasForm .clon").each(function () {
          var conjuntoValores = {};
    
          // Recorre los selects dentro de cada conjunto
          $(this).find('select').each(function () {
            var nombreCampo = $(this).attr('name');
            var valorCampo = $(this).val();
    
            // Añade el nombre y valor al conjunto de valores
            conjuntoValores[nombreCampo] = valorCampo;
          });
    
          // Agrega el conjunto de valores al array
          valores.push(conjuntoValores);
        });
    
        // Devuelve el array con los valores capturados
        return valores;
    }

    $(document).on('click', '.agregar_carrito', function (e) {
        //let id_talla = $(this).attr('talla_seleccionada');
        //console.log(talla);
        //agregar_carrito(id_talla)
        var valoresCapturados = capturarValores()
        //console.log(valoresCapturados)
        agregar_carrito(valoresCapturados)
    });

    async function agregar_carrito(valoresCapturados){
        funcion = "agregar_carrito"
        let data = await fetch('/Hathor/Controlador/controlador_carrito.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&valoresCapturados=' + encodeURIComponent(JSON.stringify(valoresCapturados))
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='add'){
                    toastr.success('Agregado al carrito')
                    $('#tallasForm').trigger('reset')
                    $('#agregar_tallas_carrito').modal('hide');
                }

                if(respuesta.mensaje=='error'){
                    toastr.error('No se permiten modificaciones de datos')
                }

                if(respuesta.mensaje=='vacio'){
                    toastr.error('Debe seleccionar una talla.')
                }
                mostrar_tallas_producto()
                mostrar_carrito()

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

    async function mostrar_caracteristicas(){
        funcion = "mostrar_caracteristicas_producto"
        let data = await fetch('/Hathor/Controlador/controlador_caracteristicas.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let producto = JSON.parse(response)
                //console.log(producto)

                let template_caracteristicas = `
                <table class="table table-hover table-responsive">
                    <thead>
                        <tr>
                            <th scope="col">N°</th>
                            <th scope="col">Caracteristica</th>
                            <th scope="col">Descripcion</th>
                        </tr>
                    </thead>
    
                    <tbody>
            `
                let contador = 0
                producto.forEach(caracteristica => {
                    contador++
                    template_caracteristicas+=`
                        <tr>
                            <td>${contador}</td>
                            <td>${caracteristica.titulo}</td>
                            <td>${caracteristica.descripcion}</td>
                        </tr>
                    `
                });
            template_caracteristicas+=`   
                    </tbody>
                </table>
            `
    
            $('#producto-carac').html(template_caracteristicas)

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

    async function mostrar_comentarios(){
        funcion = "mostrar_comentarios"
        let data = await fetch('/Hathor/Controlador/controlador_comentario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let producto = JSON.parse(response)
                //console.log(producto)

                let template_comentarios = ''
                if(producto.bandera=='1'){
                    template_comentarios+=`
                        <div class="card-comment" style="background-color: #92cace; color: #1a2c32;">
                            <img class="direct-chat-img mr-2" src="/Hathor/Recursos/Img/Avatar/${producto.avatar_sesion}" alt="Message User Image">
                            <span class="username" style="color: #1a2c32;">
                                ${producto.nombre_usuario}
                            </span>
                            <div class="comment-text" style="color: #1a2c32;">
                                Estos son los comentarios de tu tienda.
                            </div>
                        </div>
                    `
                }
                if(producto.bandera=='2'){
                    template_comentarios+=`
                        <div class="card-footer">
                            <form id="form_comentario">
                                <div class="input-group">
                                    <img class="direct-chat-img mr-2" src="/Hathor/Recursos/Img/Avatar/${producto.avatar_sesion}" alt="Message User Image">
                                    <div class="input-group-prepend">
                                        <select id="cantidad_estrellas" class="form-control">
                                            <option value="" selected disabled>Califica</option>
                                            <option value="1">1</option>
                                            <option value="2">2</option>
                                            <option value="3">3</option>
                                            <option value="4">4</option>
                                            <option value="5">5</option>
                                        </select>
                                    </div>
            
                                    <div class="btn btn-flat">
                                        <i class="fas fa-star" style="color:#5eabb2;"></i>
                                    </div>
                                    <input type="text" id="comentario" placeholder="Deja tu comentario (Opcional)" class="form-control">
                                    <span class="input-group-append">
                                        <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Calificar</button>
                                    </span>
                                </div>
                            </form>
                        </div>
                    `
                }
                template_comentarios+=`
                    <div class="direct-chat-messages direct-chat-danger comentarios">
                `

                producto.comentarios.forEach(comentario => {
                    //console.log(comentario)
                    template_comentarios+=`
                        <div class="card-comment">
                            <img class="img-circle img-sm" src="/Hathor/Recursos/Img/Avatar/${comentario.avatar}" alt="User Image">
            
                            <div class="comment-text">
                                   <span class="username">
                                    ${comentario.nombre_usuario}
                    `
                                for (let index = 0; index < comentario.calificacion; index++) {
                                    template_comentarios+=`
                                        <i class="fas fa-star" style="color:#5eabb2;"></i>
                                    `
                                }
                                let estrellas_vacias = 5-comentario.calificacion
                                for (let index = 0; index < estrellas_vacias; index++) {
                                    template_comentarios+=`
                                        <i class="far fa-star" style="color:#5eabb2;"></i>
                                    `
                                }
                        let fecha = moment(comentario.fecha,'DD/MM/YYYY')
                        let hora = moment(comentario.hora,'HH:mm:ss')

                        let fecha_hora
                        if(comentario.bandera_fecha=='1'){
                            fecha_hora = hora.fromNow()
                        }else{
                            fecha_hora = fecha.format('LL')
                        }


                        template_comentarios+=`
                                        <span class="text-muted float-right">${fecha_hora}</span>
                                    </span>
                        `
                        if(comentario.comentario!=null){
                            template_comentarios+=`
                                ${comentario.comentario}
                            `
                        }
                        template_comentarios+=`
                                </div>
                            </div>
                        `
                });
                template_comentarios+=`
                    </div>
                `
                //template_preguntas+=``
                $('#comentarios').html(template_comentarios)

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

    async function guardar_comentario(comentario,estrellas){
        funcion = "guardar_comentario"
        let data = await fetch('/Hathor/Controlador/controlador_comentario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&comentario=' + comentario + '&&estrellas=' + estrellas
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let comentario = JSON.parse(response)
                //console.log(comentario)
                verificar_productos()
                $('#form_comentario').trigger('reset')

            } catch (error){
                if(response=='sin_calificar'){
                    toastr.error('No ha calificado el producto.') 
                }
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
    $(document).on('submit','#form_comentario',(e)=>{
        let comentario = $('#comentario').val()
        let estrellas = $('#cantidad_estrellas').val()
        if(estrellas==null){
            estrellas=0
        }
        //console.log(comentario+' '+estrellas)
        guardar_comentario(comentario,estrellas)
        e.preventDefault()
    })

    async function mostrar_preguntas(){
        funcion = "mostrar_preguntas"
        let data = await fetch('/Hathor/Controlador/controlador_pregunta.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let producto = JSON.parse(response)
                //console.log(producto)

                let template_preguntas = ''
                if(producto.bandera=='2'){
                    template_preguntas+=`
                        <div class="card-footer">
                            <form id="form_pregunta">
                                <div class="input-group">
                                    <img class="direct-chat-img mr-2" src="/Hathor/Recursos/Img/Avatar/${producto.avatar_sesion}" alt="Message User Image">
                                    <input type="text" id="pregunta" placeholder="¿Tienes alguna duda?" class="form-control" required>
                                    <span class="input-group-append">
                                        <button type="submit" class="btn" style="background-color: #3A7680; color: #ddf0f0;">Preguntar</button>
                                    </span>
                                </div>
                            </form>
                        </div>
                    `
                }
                    template_preguntas+=`
                        <div class="direct-chat-messages preguntas">
                    `

                producto.preguntas.forEach(pregunta => {
                    //console.log(pregunta)

                    let fecha_pregunta = moment(pregunta.fecha,'DD/MM/YYYY')
                    let hora_pregunta = moment(pregunta.hora,'HH:mm:ss')

                    let fecha_hora_pregunta
                    if(pregunta.bandera_fecha=='1'){
                        fecha_hora_pregunta = hora_pregunta.fromNow()
                    }else{
                        fecha_hora_pregunta = fecha_pregunta.format('LL')
                    }

                        template_preguntas+=`
                            <div class="direct-chat-msg">
                                <div class="direct-chat-infos clearfix">
                                    <span class="direct-chat-name float-left">${pregunta.nombre_usuario}</span>
                                    <span class="direct-chat-timestamp float-right">${fecha_hora_pregunta}</span>
                                </div>
                                <img class="direct-chat-img" src="/Hathor/Recursos/Img/Avatar/${pregunta.avatar}" alt="Message User Image">
                                <div class="direct-chat-text" style="background-color: #ddf0f0; color: #1a2c32;">
                                ${pregunta.contenido}
                                </div>
                        `
                        if(pregunta.estado_respuesta=='0'){
                            if(producto.bandera=='1'){
                                template_preguntas+=`
                                    <div class="card-footer">
                                        <form>
                                            <div class="input-group">
                                                <img class="direct-chat-img mr-2" src="/Hathor/Recursos/Img/Avatar/${producto.avatar}" alt="Message User Image">
                                                <input type="text" placeholder="Responde a tus clientes" class="form-control respuesta" required>
                                                <input type="hidden" value="${pregunta.id}" class="id_pregunta">
                                                <span class="input-group-append">
                                                    <button class="btn guardar_respuesta" style="background-color: #3A7680; color: #ddf0f0;">Responder</button>
                                                </span>
                                            </div>
                                        </form>
                                    </div>
                                `
                            }
                        }else{

                            let fecha_respuesta = moment(pregunta.respuesta.fecha,'DD/MM/YYYY')
                            let hora_respuesta = moment(pregunta.respuesta.hora,'HH:mm:ss')
        
                            let fecha_hora_respuesta
                            if(pregunta.respuesta.bandera_fecha=='1'){
                                fecha_hora_respuesta = hora_respuesta.fromNow()
                            }else{
                                fecha_hora_respuesta = fecha_respuesta.format('LL')
                            }

                            template_preguntas+=`
                                <div class="direct-chat-msg right">
                                    <div class="direct-chat-infos clearfix">
                                        <span class="direct-chat-name float-right">${producto.nombre_usuario}</span>
                                        <span class="direct-chat-timestamp float-left">${fecha_hora_respuesta}</span>
                                    </div>
                                    <img class="direct-chat-img" src="/Hathor/Recursos/Img/Avatar/${producto.avatar}" alt="Message User Image">
                                    <div class="direct-chat-text" style="background-color: #92cace; color: #1a2c32;">
                                        ${pregunta.respuesta.contenido}
                                    </div>
                                </div>
                            `
                        }
                        template_preguntas+=`
                            </div>
                        `
                });
                    template_preguntas+=`
                        </div>
                    `
                //template_preguntas+=``
                $('#producto-preg').html(template_preguntas)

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

    async function verificar_productos(){
        funcion = "verificar_productos"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let producto = JSON.parse(response)
                //console.log(producto)
                if(producto.usuario_sesion!='' && producto.bandera=="2"){
                    mostrar_notificaciones()
                    favorito()
                }
                imagenes_producto(producto)
                
                
                $('#marca').text('Marca: '+producto.marca)
                $('#sku').text('SKU: '+producto.sku)
                mostrar_precio_calificacion(producto)

                informacion_tienda(producto)
                mostrar_tallas_producto()

                mostrar_caracteristicas()
                mostrar_preguntas()
                mostrar_comentarios()
                
            } catch (error){
                console.error(error)
                //console.log(response)   
                if(response=='error'){
                    location.href = '/Hathor/'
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
    
    $(document).on('click','.imagen_cambio',(e)=>{
        let elemento = $(this)[0].activeElement
        //console.log(elemento)
        let img = $(elemento).attr('prod_img')
        //console.log(img)
        $('#imagen_principal').attr('src','/Hathor/Recursos/Img/Productos/'+img)
        $('#ex1').zoom();
    })

    async function guardar_pregunta(pregunta){
        funcion = "guardar_pregunta"
        let data = await fetch('/Hathor/Controlador/controlador_pregunta.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&pregunta=' + pregunta
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let pregunta = JSON.parse(response)
                //console.log(pregunta)
                mostrar_preguntas()
                $('#form_pregunta').trigger('reset')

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
    $(document).on('submit','#form_pregunta',(e)=>{
        let pregunta = $('#pregunta').val()
        //console.log(pregunta)
        guardar_pregunta(pregunta)
        e.preventDefault()
    })

    async function guardar_respuesta(respuesta,id_pregunta){
        funcion = "guardar_respuesta"
        let data = await fetch('/Hathor/Controlador/controlador_respuesta.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&respuesta=' + respuesta + '&&id_pregunta=' + id_pregunta
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                mostrar_preguntas()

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
    $(document).on('click','.guardar_respuesta',(e)=>{
        let elemento = $(this)[0].activeElement.parentElement.parentElement
        //console.log(elemento)
        let respuesta = $(elemento).children('input.respuesta').val()
        let id_pregunta = $(elemento).children('input.id_pregunta').val()
        //console.log(respuesta+'  '+id_pregunta)

        if(respuesta!=''){
            guardar_respuesta(respuesta,id_pregunta)
        }else{
           toastr.error('Respuesta vacia.') 
        }

        e.preventDefault()
    })

    async function marcar_favorito(id_favorito,estado_favorito){
        funcion = "marcar_favorito"
        let data = await fetch('/Hathor/Controlador/controlador_favoritos.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id_favorito=' + id_favorito + '&&estado_favorito=' + estado_favorito
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='error'){
                    toastr.error('No se permiten modificaciones de datos')
                }
                favorito()
                mostrar_favoritos()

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
    $(document).on('click','.bandera_favorito',(e)=>{
        let elemento = $(this)[0].activeElement
        //console.log(elemento)
        let id_favorito = $(elemento).attr('id_favorito')
        let estado_favorito = $(elemento).attr('estado_favorito')
        //console.log(id_favorito+'  '+estado_favorito)
        marcar_favorito(id_favorito,estado_favorito)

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

    function generarCadenaUnicaTalla() {
        return 'talla_elegida_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    }

    function generarCadenaUnicaCantidad() {
        return 'cantidad_elegida_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    }

    function generarCadenaUnicaCampo() {
        return 'campo_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    }

    $(document).on('click','.abrir_cerrar',(e)=>{
        let elemento = $(this)[0].activeElement
        let opcion = $(elemento).attr('opcion')
        //console.log(opcion)

        if(opcion=="abrir"){
            //console.log('CERRADO')
            $('.abrir_cerrar').attr('opcion','abrir')
            $('#icono_menu_izquierdo').removeClass('fa-solid fa-angles-right').addClass('fa-solid fa-angles-right')
            $('.abrir_cerrar').attr('title','Abrir Menú')
        }

        if(opcion=="cerrar"){
            //console.log('ABIERTO')
            $('.abrir_cerrar').attr('opcion','cerrar')
            $('#icono_menu_izquierdo').removeClass('fa-solid fa-angles-left').addClass('fa-solid fa-angles-left')
            $('.abrir_cerrar').attr('title','Ocultar Menú')
        }
    })

    $(document).on('click','.mensaje_talla_sin_sesion',(e)=>{
        toastr.info('Debe iniciar sesión para poder agregar al carrito','Información!')
    })

    $(document).on('click','.mensaje_talla_con_sesion',(e)=>{
        toastr.error('No tiene permitido hacer esta acción','Información!')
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