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
          verificar_id()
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

  async function verificar_id(){
    funcion = "verificar_id"
    let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
        method: 'POST',
        headers: {'Content-Type':'application/x-www-form-urlencoded'},
        body: 'funcion='+funcion
    })

    if(data.ok==true){
        let response = await data.text();
        //console.log(response)
        try{
          if(response=='success'){
            //console.log('Legal')
            //location.href = '/Hathor/'
          }else if(response=='danger'){
            location.href = '/Hathor/Vista/RecuperarContrasena/404contrasena.php'
          }
          else if(response=='error'){
            location.href = '/Hathor/'
          }
          cerrar_carga()

        } catch (error){
          //location.href = '/Hathor/'
          console.error(error)
          //console.log('response')   
        }
    }else{
      Swal.fire({
        icon: 'error',
        title: data.statusText,
        text: 'Error de código ' + data.status
      })
    }
  }

  async function nueva_contrasena(contrasena){
    funcion = "nueva_contrasena"
    let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
        method: 'POST',
        headers: {'Content-Type':'application/x-www-form-urlencoded'},
        body: 'funcion='+funcion + '&&contrasena='+contrasena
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
              title: 'El cambio de contraseña fue exitoso.',
              showConfirmButton: true,
              timer: 10000
            }).then(function(){
              cerrar_carga()
              $('#form-nueva_contrasena').trigger('reset')
              location.href = '/Hathor/Vista/login.php'
            })
          }

        } catch (error){
          console.error(error)
          //console.log(response) 
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'No podemos ayudarte, intenta nuevamente.'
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
      let contrasena = $('#contrasena_nueva').val()
      //console.log(contrasena)
      //carga('Registrando usuario...')
      nueva_contrasena(contrasena)
    }
  });

  jQuery.validator.addMethod("contrasena_existe",
  function(value,element){
    let funcion = "contrasena_existe"
    let bandera;
    $.ajax({
      type: "POST",
      url: "/Hathor/Controlador/controlador_usuario.php",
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
  "Ya usó esta contraseña.");
    $('#form-nueva_contrasena').validate({
        rules: {
          contrasena_nueva: {
            required: true,
            contrasena_existe: true,
            minlength: 8,
            maxlength: 20
          },
          confirmar_contraseña: {
            required: true,
            equalTo: "#contrasena_nueva"
          }
        },
        messages: {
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