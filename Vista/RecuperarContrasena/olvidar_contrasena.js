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

  async function enviar_correo_recuperacion(email){
    funcion = "enviar_correo_recuperacion"
    let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
        method: 'POST',
        headers: {'Content-Type':'application/x-www-form-urlencoded'},
        body: 'funcion='+funcion + '&&email='+email
    })

    if(data.ok==true){
        let response = await data.text();
        //console.log(response)
        try{
          let respuesta = JSON.parse(response)
          //console.log(respuesta)
          if(respuesta.mensaje=="enviado"){
            Swal.fire({
              position: 'center',
              icon: 'success',
              title: 'Por favor, revisa tu correo electrónico para recuperar tu contraseña.',
              showConfirmButton: true,
              timer: 10000
            }).then(function(){
              cerrar_carga()
              $('#form-registro').trigger('reset')
              location.href = '/Hathor/Vista/login.php'
            })
          }

        } catch (error){
          console.error(error)
          //console.log(response) 
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'La cuenta a la que pertenece el correo no está activa.'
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
      let email = $('#email').val()
      //console.log(email)
      carga('Validando información')
      enviar_correo_recuperacion(email)
    }
  });

  jQuery.validator.addMethod("correo_existente",
  function(value,element){
    let funcion = "verificar_correo"
    let bandera;
    $.ajax({
      type: "POST",
      url: "/Hathor/Controlador/controlador_usuario.php",
      data: 'funcion='+funcion+'&&value='+value,
      async: false,
      success: function(response){
        //console.log(response)
        if(response=="existe"){
          bandera = true
        }else{  
          bandera = false
        }
      }
    })
    //console.log(bandera)
    return bandera
  },
  "El correo no está registrado.");
    $('#form-recuperar_contrasena').validate({
        rules: {
            email:{
              required: true,
              email: true,
              correo_existente: true
            },
        },
        messages: {
            email: {
              required: "Campo obligatorio.",
              email: "Revisa tu dirección de correo."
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