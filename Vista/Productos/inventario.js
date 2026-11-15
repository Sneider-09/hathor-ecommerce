$(document).ready(function(){
    
    bsCustomFileInput.init();
    carga()
    $('#icono_buscar').hide()
    verificar_sesion()
    moment.locale('es')
    //setTimeout(verificar_sesion,2000)

    $('#venta_categoria').select2({
        placeholder: 'Selecciona la categoria del producto.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })

    $('#venta_subcategoria').select2({
        placeholder: 'Selecciona la subcategoria del producto.',
        language:{
            noResults: function(){
                return "No hay coincidencias"
            },
            searching: function(){
                return "Buscando..."
            }
        }
    })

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

    async function selecciona_categoria(){
        funcion = "selecciona_categoria"
        let data = await fetch('/Hathor/Controlador/controlador_categoria.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let categorias = JSON.parse(response)
                //console.log(categorias)
                let template = ''
                categorias.forEach(categoria => {
                    template +=`
                        <option value="${categoria.id}">${categoria.categoria}</option>
                    `
                });
                $('#venta_categoria').html(template)
                $('#venta_categoria').val('').trigger('change')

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

    async function selecciona_subcategoria(){
        funcion = "selecciona_subcategoria"
        let data = await fetch('/Hathor/Controlador/controlador_subcategoria.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+funcion
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let subcategorias = JSON.parse(response)
                //console.log(categorias)
                let template = ''
                subcategorias.forEach(subcategoria => {
                    template +=`
                        <option value="${subcategoria.id}">${subcategoria.subcategoria}</option>
                    `
                });
                $('#venta_subcategoria').html(template)
                $('#venta_subcategoria').val('').trigger('change')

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
                    if(sesion.tipo_usuario==2 || sesion.tipo_usuario==3){
                        //Sesion iniciada->Usuarios que no sean clientes
                        $('#avatar_menu').attr('src','/Hathor/Recursos/Img/Avatar/'+sesion.avatar)
                        $('#usuario_menu').text(sesion.nombre_usuario)
                        mostrar_menu_superior(sesion)
                        mostrar_menu_izquierdo(sesion)
                        $('#active_nav_inventario').addClass('active')
                        $('#active_nav_catalogo').addClass('active')
                        mostrar_productos_venta()
                        mostrar_productos_retirados()
                        mostrar_productos_bodega()
                        marcas_usadas()
                        numero_pedidos()

                        selecciona_categoria()
                        selecciona_subcategoria()

                    if(sesion.tipo_usuario!=2 && sesion.tipo_usuario!=3){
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

    async function mostrar_productos_venta(){
        funcion = "mostrar_productos_venta"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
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
                $('#productos_en_venta').DataTable( {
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
                                
                                let precio = Math.round(datos.precio / 1000) * 1000;
                                let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);
            
                                let descuento =Math.round(datos.precio_descuento / 1000) * 1000;
                                let descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);

                                //let precio = datos.precio;
                                //let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);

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

                                            <h3 class="widget-user-username">${datos.producto}</h3>
                                            <h5 class="widget-user-desc">${datos.marca}</h5>
                                        </div>

                                        <div class="card-footer p-0">
                                            <div class="card-body pt-2">
                                                <div class="row">
                                                    <div class="col-md-7">
                                                        <ul class="ml-4 mb-0 fa-ul" style="color:#1a2c32;">
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-barcode"></i></span> SKU: ${datos.sku}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-hand-holding-dollar"></i></span> Precio: COP${precio_formateado}</li>
                                                        `
                                                    if(datos.descuento!=0){
                                                        template+= `
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-percent"></i></span> Precio con descuento (${datos.descuento}%): COP${descuento_formateado}</li>
                                                        `
                                                    }else{
                                                        template+= `
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-percent"></i></span> No aplica descuento</li>
                                                            `  
                                                    }
                                                        template+= `
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-boxes-stacked"></i></span> Pares disponibles: ${datos.disponibles}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-shield-halved"></i></span> Garantia: ${datos.garantia}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-shoe-prints"></i></span> Clasificación: ${datos.categoria} - ${datos.subcategoria}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-calendar"></i></span> Fecha de creación: ${fecha_hora_creacion}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-clock"></i></span> Modificado: ${fecha_hora_edicion}</li>
                                                        </ul>
                                                    </div>
                                                    <div class="col-md-5 text-center">
                                                        <img width="150" height="150" src="/Hathor/Recursos/Img/Productos/${datos.imagen}" alt="${datos.imagen}" class="img-fluid">
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="card-footer">
                                            
                                                <div class="text-right">`
                                                    if(datos.dueño_empleado=='empleado'){
                                                        template+= `<button id="${datos.id}" 
                                                                            nombre="${datos.producto}"
                                                                            precio="${datos.precio}"
                                                                            descuento="${datos.descuento}"
                                                                            garantia="${datos.garantia}" 
                                                                            img="${datos.imagen}"
                                                                            id_categoria="${datos.id_categoria}"
                                                                            id_subcategoria="${datos.id_subcategoria}"
                                                                            id_producto_subcategoria="${datos.id_producto_subcategoria}"
                                                                            class="editar_venta btn" style="background-color: #bfe1e2; color: #1a2c32;" title="Editar producto" type="button" data-bs-toggle="modal" data-bs-target="#modal_editar_venta"><i class="fas fa-paintbrush"></i></button>
                                                                <button id="${datos.id}" nombre="${datos.producto}" img="${datos.imagen}" class="eliminar_inventario btn" style="background-color: #bfe1e2; color: #1a2c32;" title="Eliminar producto" type="button"><i class="fas fa-trash-alt"></i></button>
                                                                <a class="btn" style="background-color: #3A7680; color: #bfe1e2;" href="/Hathor/Vista/Productos/imagenes_tallas.php?producto=${datos.producto}&&id=${datos.id}&&img=${datos.imagen}" type="button">Detalles</i></a>`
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

    async function editar_venta(datos){
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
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
                        mostrar_productos_venta()
                        $('#form-editar_venta').trigger('reset')
                        $('#modal_editar_venta').modal('hide')
                    })
                }else if(respuesta.mensaje=='danger'){
                    Swal.fire({
                        icon: 'warning',
                        title: 'Oops...',
                        text: 'Algunos datos ya están en el sistema.'
                    })
                    $('#modal_editar_venta').modal('hide')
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

    $(document).on('click','.editar_venta',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        let nombre = $(elemento).attr('nombre')
        let precio = $(elemento).attr('precio')
        let descuento = $(elemento).attr('descuento')
        let garantia = $(elemento).attr('garantia')
        let id_categoria = $(elemento).attr('id_categoria')
        let id_subcategoria = $(elemento).attr('id_subcategoria')
        let id_producto_subcategoria = $(elemento).attr('id_producto_subcategoria')
        let imagen = $(elemento).attr('img')

        $('#widget_nombre_producto').text(nombre)
        $('#widget_imagen_producto').attr('src','/Hathor/Recursos/Img/Productos/'+imagen)
        $('#id_venta_editar').val(id)
        $('#producto_subcategoria').val(id_producto_subcategoria)
        $('#venta_precio').val(precio)
        $('#venta_descuento').val(descuento)
        $('#venta_garantia').val(garantia)
        $('#venta_categoria').val(id_categoria).trigger('change')
        $('#venta_subcategoria').val(id_subcategoria).trigger('change')
        //$('#venta_categoria').val(categoria)
    })

    $.validator.setDefaults({
        submitHandler: function () {
            let funcion = "editar_venta"
            let datos = new FormData($('#form-editar_venta')[0])
            datos.append('funcion',funcion)
            //alert('Validado')
            editar_venta(datos)
        }
    });
    $('#form-editar_venta').validate({
        rules: {
            venta_precio: {
                required: true,
                digits: true,
                minlength: 2,
                maxlength: 100
            },
            venta_descuento: {
                required: true,
                digits: true,
                minlength: 1,
                maxlength: 10
            },
            venta_garantia: {
                required: true,
                minlength: 1,
                maxlength: 10
            },
            venta_categoria: {
                required: true
            },
            venta_subcategoria: {
                required: true
            }
        },
        messages: {
            venta_precio: {
                required: "Campo obligatorio.",
                digits: "Solo se admiten números",
                minlength: "Mínimo 2 caracteres.",
                maxlength: "Máximo 100 caracteres."
            },
            venta_escuento: {
                required: "Campo obligatorio.",
                digits: "Solo se admiten números",
                minlength: "Mínimo 1 caracteres.",
                maxlength: "Máximo 10 caracteres."
            },
            venta_garantia: {
                required: "Campo obligatorio.",
                minlength: "Mínimo 1 caracteres.",
                maxlength: "Máximo 10 caracteres."
            },
            venta_categoria: {
                required: "Campo obligatorio."
            },
            venta_subcategoria: {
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

    async function mostrar_productos_retirados(){
        funcion = "mostrar_productos_retirados"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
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
                $('#productos_retirados').DataTable( {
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
                                
                                let precio = Math.round(datos.precio / 1000) * 1000;
                                let precio_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(precio);
            
                                let descuento =Math.round(datos.precio_descuento / 1000) * 1000;
                                let descuento_formateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, }).format(descuento);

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

                                            <h3 class="widget-user-username">${datos.producto}</h3>
                                            <h5 class="widget-user-desc">${datos.marca}</h5>
                                        </div>

                                        <div class="card-footer p-0">
                                            <div class="card-body pt-2">
                                                <div class="row">
                                                    <div class="col-md-7">
                                                        <ul class="ml-4 mb-0 fa-ul" style="color:#1a2c32;">
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-barcode"></i></span> SKU: ${datos.sku}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-hand-holding-dollar"></i></span> Precio: COP${precio_formateado}</li>
                                                        `
                                                    if(datos.descuento!=0){
                                                        template+= `
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-percent"></i></span> Precio con descuento (${datos.descuento}%): COP${descuento_formateado}</li>
                                                        `
                                                    }else{
                                                        template+= `
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-percent"></i></span> No aplica descuento</li>
                                                        `  
                                                    }
                                                        template+= `
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-boxes-stacked"></i></span> Pares disponibles: ${datos.disponibles}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-shield-halved"></i></span> Garantia: ${datos.garantia}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-shoe-prints"></i></span> Clasificación: ${datos.categoria} - ${datos.subcategoria}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-calendar"></i></span> Fecha de creación: ${fecha_hora_creacion}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-clock"></i></span> Modificado: ${fecha_hora_edicion}</li>
                                                        </ul>
                                                    </div>
                                                    <div class="col-md-5 text-center">
                                                        <img width="150" height="150" src="/Hathor/Recursos/Img/Productos/${datos.imagen}" alt="${datos.imagen}" class="img-fluid">
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="card-footer">
                                                <div class="text-right">`
                                                    if(datos.dueño_empleado=='empleado'){
                                                        template+= `<button class="actualizar_venta btn" style="background-color: #bfe1e2; color: #1a2c32;" id="${datos.id}" nombre="${datos.producto}" img="${datos.imagen}" type="button">Vender</i></button>`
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

    async function actualizar_estado_venta(id,nombre,img){
        let funcion = "actualizar_estado_venta"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id='+ id + '&&nombre='+ nombre + '&&img='+ img
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                respuesta = JSON.parse(response)
                //console.log(respuesta)
                Swal.fire({
                    icon: 'success',
                    title: 'Reactivado',
                    text: 'El producto se encuentra en su catálogo.'
                })
                mostrar_productos_retirados()
                mostrar_productos_venta()
                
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

    $(document).on('click','.actualizar_venta',(e)=>{
        let elemento = $(this)[0].activeElement;
        let id = $(elemento).attr('id')
        let nombre = $(elemento).attr('nombre')
        let img = $(elemento).attr('img')
        //console.log(id)
        actualizar_estado_venta(id,nombre,img)
    })

    async function eliminar_inventario(id,nombre,img){
        let funcion = "eliminar_inventario"
        let respuesta = ''
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion='+ funcion + '&&id='+ id + '&&nombre='+ nombre + '&&img='+ img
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

    $(document).on('click','.eliminar_inventario',(e)=>{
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
            title: '¿Está seguro de eliminar el producto: '+nombre+' de su catálogo de ventas?',
            text: "Deberá reactivarlo nuevamente.",
            imageUrl: '/Hathor/Recursos/Img/Productos/'+img,
            imageWidth: 100,
            imageHeight: 100,
            showCancelButton: true,
            confirmButtonText: 'Si, eliminar',
            cancelButtonText: 'No, no eliminar!',
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
                eliminar_inventario(id,nombre,img).then(respuesta=>{
                    //console.log(respuesta)
                    if(respuesta.mensaje=='eliminado'){
                        swalWithBootstrapButtons.fire(
                            'Eliminado!',
                            'Se eliminó del catálogo: '+nombre,
                            'success'
                        )
                        mostrar_productos_venta()
                        mostrar_productos_retirados()
                    }
                })
            } else if (
              result.dismiss === Swal.DismissReason.cancel
            ) {
              swalWithBootstrapButtons.fire(
                'Cancelado',
                'Sigue activo el producto: '+nombre,
                'error'
              )
            }
          })
    })

    async function mostrar_productos_bodega(){
        funcion = "mostrar_productos_bodega"
        let data = await fetch('/Hathor/Controlador/controlador_producto_tienda.php',{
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
                $('#productos_en_bodega').DataTable( {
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

                                            <h3 class="widget-user-username">${datos.producto}</h3>
                                            <h5 class="widget-user-desc">${datos.marca}</h5>
                                        </div>

                                        <div class="card-footer p-0">
                                            <div class="card-body pt-2">
                                                <div class="row">
                                                    <div class="col-md-7">
                                                        <ul class="ml-4 mb-0 fa-ul" style="color:#1a2c32;">
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-barcode"></i></span> SKU: ${datos.sku}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-boxes-stacked"></i></span> Nombre corto: ${datos.nombre_corto}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-calendar"></i></span> Fecha de creación: ${fecha_hora_creacion}</li>
                                                            <li><span class="fa-li"><i class="fas fa-lg fa-clock"></i></span> Modificado: ${fecha_hora_edicion}</li>
                                                        </ul>
                                                    </div>
                                                    <div class="col-md-5 text-center">
                                                        <img width="150" height="150" src="/Hathor/Recursos/Img/Productos/${datos.imagen}" alt="${datos.imagen}" class="img-fluid">
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="card-footer">
                                                <div class="text-right">`
                                                if(datos.dueño_empleado=='empleado'){
                                                    template+= `<a class="btn" style="background-color: #bfe1e2; color: #1a2c32;" href="/Hathor/Vista/Productos/vender.php?producto=${datos.producto}&&id=${datos.id}" type="button">Vender</i></a>
                                                    </div>`
                                                }
                                                template+= `    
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

    async function marcas_usadas(){
        funcion = "mostrar_todas_marcas"
        let data = await fetch('/Hathor/Controlador/controlador_marcas.php',{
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
                $('#marcas_trabajadas').DataTable( {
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
                                    <div class="card-body pt-0">
                                        <div class="row">
                                            <div class="col-md-7">
                                                <h2 class="lead"><b>${datos.marca}</b></h2>
                                                <ul class="ml-4 mb-0 fa-ul" style="color:#1a2c32;">
                                                    <li><span class="fa-li"><i class="fas fa-lg fa-file"></i></span> Descipción: ${datos.descripcion}</li>
                                                    <li><span class="fa-li"><i class="fas fa-lg fa-marker"></i></span> Se usa en: ${datos.veces_usada} productos</li>
                                                    <li><span class="fa-li"><i class="fas fa-lg fa-calendar"></i></span> Fecha de creación: ${fecha_hora_creacion}</li>
                                                    <li><span class="fa-li"><i class="fas fa-lg fa-clock"></i></span> Modificado: ${fecha_hora_edicion}</li>
                                                </ul>
                                            </div>
                                        <div class="col-md-5 text-center">
                                            <img width="150" height="150" src="/Hathor/Recursos/Img/Marcas/${datos.logo}" alt="${datos.logo}" class="img-fluid">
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