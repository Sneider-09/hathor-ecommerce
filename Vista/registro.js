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

  async function registrar_usuario(nombres,apellidos,identificacion,telefono,nombre_usuario,pass,email){
    funcion = "registrar_usuario"
    let data = await fetch('/Hathor/Controlador/controlador_usuario.php',{
        method: 'POST',
        headers: {'Content-Type':'application/x-www-form-urlencoded'},
        body: 'funcion='+funcion +'&&nombres='+nombres +'&&apellidos='+apellidos +'&&identificacion='+identificacion +'&&telefono='+telefono +'&&nombre_usuario='+nombre_usuario +'&&pass='+pass +'&&email='+email
    })

    if(data.ok==true){
        let response = await data.text();
        //console.log(response)
        try{
          let respuesta = JSON.parse(response)
          //console.log(respuesta)
          if(respuesta.mensaje=="registrado"){
            Swal.fire({
              position: 'center',
              icon: 'success',
              title: 'Por favor, revisa tu correo electrónico para confirmar tu identidad.',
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
            text: 'No podemos registrarte, intenta nuevamente.'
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
      let nombres = $('#nombres').val()
      let apellidos = $('#apellidos').val()
      let identificacion = $('#identificacion').val()
      let telefono = $('#telefono').val()
      let nombre_usuario = $('#username').val()
      let pass = $('#pass').val()
      let email = $('#email').val()

      carga('Registrando usuario...')
      registrar_usuario(nombres,apellidos,identificacion,telefono,nombre_usuario,pass,email)
    }
  });
  jQuery.validator.addMethod("usuario_existente",
  function(value,element){
    let funcion = "verificar_usuario"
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
  "El nombre de usuario ya está en uso.");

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
          bandera = false
        }else{  
          bandera = true
        }
      }
    })
    //console.log(bandera)
    return bandera
  },
  "El correo ya está en uso.");

  jQuery.validator.addMethod("validar_correo",
    function(value,element){
      let expRegu =  /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/ 
      return expRegu.test(value)
    },
    "El email no es válido.");

  jQuery.validator.addMethod("letras",
    function(value,element){
      let espacio = value.replace(/ /g, "")
      return /^[A-Za-z]+$/.test(espacio)
    },
    "Solo se admiten letras.");
    $('#form-registro').validate({
        rules: {
            username: {
              required: true,
              minlength: 4,
              maxlength: 20,
              usuario_existente: true
            },
            email:{
              required: true,
              email: true,
              correo_existente: true,
              validar_correo: true
            },
            pass: {
              required: true,
              minlength: 8,
              maxlength: 20
            },
            pass_repeat: {
              required: true,
              equalTo: "#pass"
            },
            nombres: {
              required: true,
              letras: true
            },
            apellidos: {
              required: true,
              letras: true
            },
            identificacion: {
              required: true,
              digits: true,
              minlength: 8,
              maxlength: 10
            },
            telefono: {
              required: true,
              digits: true,
              minlength: 10,
              maxlength: 10
            },
            terms: {
              required: true
            },
        },
        messages: {
            username: {
              required: "Campo obligatorio.",
              minlength: "Mínimo 4 caracteres.",
              maxlength: "Máximo 20 caracteres."
            },
            email: {
              required: "Campo obligatorio.",
              email: "Revisa tu dirección de correo."
            },
            pass: {
              required: "Campo obligatorio.",
              minlength: "Mínimo 8 caracteres.",
              maxlength: "Máximo 20 caracteres."
            },
            pass_repeat: {
              required: "Campo obligatorio.",
              equalTo: "Las contraseñas no coinciden."
            },
            nombres: {
              required: "Campo obligatorio."
            },
            apellidos: {
              required: "Campo obligatorio."
            },
            identificacion: {
              required: "Campo obligatorio.",
              digits: "Solo se admiten números",
              minlength: "Mínimo 8 caracteres.",
              maxlength: "Máximo 10 caracteres."
            },
            telefono: {
              required: "Campo obligatorio.",
              digits: "Solo se admiten números",
              minlength: "Mínimo 10 caracteres.",
              maxlength: "Máximo 10 caracteres."
            },
            terms: "Acepta los terminos del servicio para continuar."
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