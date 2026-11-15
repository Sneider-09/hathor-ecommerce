$(document).ready(function(){

    var funcion
    carga()
    verificar_sesion()
    //setTimeout(verificar_sesion,2000) 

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
                    location.href = '/Hathor/'
                }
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

    async function iniciar_sesion(nombre_usuario,pass){
        funcion = "iniciar_sesion"
        let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'funcion=' + funcion + '&&nombre_usuario=' + nombre_usuario + '&&pass=' + pass
        })

        if(data.ok==true){
            let response = await data.text();
            //console.log(response)
            try{
                let respuesta = JSON.parse(response)
                //console.log(respuesta)
                if(respuesta.mensaje=='inicio'){
                    toastr.success('Iniciaste sesión...')
                    location.href = '/Hathor/'
                }else if(respuesta.mensaje=='error'){
                    toastr.error('Credenciales de usuario incorrectas...')
                }else if(respuesta.mensaje=='pendiente'){
                    toastr.error('Su cuenta aun no está activa...')
                }else if(respuesta.mensaje=='suspendido'){
                    toastr.error('Esta cuenta ha sido suspendida temporalmente...')
                }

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

    $('#form-inicio-sesion').submit(e=>{
        let nombre_usuario = $('#user').val()
        let pass = $('#pass').val()
        //console.log(nombre_usuario +' '+pass);
        carga('Iniciando Sesión...')
        iniciar_sesion(nombre_usuario,pass)
        e.preventDefault() 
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