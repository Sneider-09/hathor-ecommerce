$(document).ready(function(){
    
    var funcion    
    //carga('Tu cuenta está siendo activada...')
    activar_cuenta()
    //setTimeout(verificar_sesion,2000) 

  async function activar_cuenta(){
    funcion = "activar_cuenta"
    let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
        method: 'POST',
        headers: {'Content-Type':'application/x-www-form-urlencoded'},
        body: 'funcion='+funcion
    })

    if(data.ok==true){
        let response = await data.text();
        //console.log(response)
        try{
            let activacion = JSON.parse(response)
            //console.log(activacion)
            //let template=''
            if(activacion.mensaje == 'Activada'){
                Swal.fire({
                    position: 'center',
                    icon: 'success',
                    title: 'Cuenta Activada',
                    showConfirmButton: true,
                    timer: 10000
                }).then(function(){
                    cerrar_carga()
                    location.href = '/Hathor/Vista/login.php'
                })
            }else if(activacion.mensaje == 'verificada'){
                location.href = '/Hathor/Vista/404verify.php'
            }
            else{
                location.href = '/Hathor/'
            }
            
        } catch (error){
            console.error(error)
            //console.log(response)   
            /*if(response=='error'){
                location.href = '/Hathor/'
            }*/
        }
    }else{
        Swal.fire({
            icon: 'error',
            title: data.statusText,
            text: 'Error de código ' + data.status
        })
    }
}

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