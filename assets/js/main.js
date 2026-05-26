// =============================================
// VITTURA - Proyecto final de trimestre
// JavaScript para login y formulario de contacto
// =============================================

// Básicamente aquí lo que hago es esperar a que el HTML esté cargado
// para poder buscar los elementos por id sin que salga null
document.addEventListener("DOMContentLoaded", function() {
    configurarFormularioContacto();
    configurarLogin();
});


function configurarFormularioContacto() {

    // Pongo let y no var porque Lorena nos dijo en clase que var ya no se usa tanto y es mejor pillar la costumbre.
    let formContacto = document.getElementById("form-contacto");
    let cajaMensaje = document.getElementById("mensaje-exito");

    // En coches.html no hay formulario, así que no hacemos nada
    if (formContacto == null) {
        return;
    }

    formContacto.addEventListener("submit", function(event) {

        // Básicamente lo que hace esto es frenar el envío con preventDefault para que la página no se recargue en GitHub Pages
        event.preventDefault();

        // Con esto conseguimos que aparezca el mensaje verde de éxito sin mandar datos a un servidor
        cajaMensaje.innerHTML = "¡Mensaje enviado con éxito! Nos pondremos en contacto contigo.";
        cajaMensaje.style.display = "block";

        // La idea de esto es vaciar los campos después de enviar para que quede limpio
        formContacto.reset();

    });

}


function configurarLogin() {

    // Pongo let y no var porque Lorena nos dijo en clase que var ya no se usa tanto y es mejor pillar la costumbre.
    let cajaLogin = document.getElementById("formulario-login");
    let zonaBienvenida = document.getElementById("zona-bienvenida");
    let botonLogin = document.getElementById("boton-login");
    let botonLogout = document.getElementById("boton-logout");
    let inputUser = document.getElementById("usuario");
    let inputPass = document.getElementById("password");
    let textoBienvenida = document.getElementById("texto-bienvenida");

    // El login solo esta en login.html
    if (botonLogin == null) {
        return;
    }

    botonLogin.addEventListener("click", function() {

        let nombreUsuario = inputUser.value;

        if (nombreUsuario == "" || nombreUsuario == null) {
            nombreUsuario = "invitado";
        }

        // Con esto conseguimos que si meten cualquier texto, la tarjeta del formulario se esconda y salga el mensaje de bienvenida
        cajaLogin.style.display = "none";
        zonaBienvenida.style.display = "block";

        textoBienvenida.innerHTML = "Bienvenido al club de Vittura, " + nombreUsuario;

    });

    botonLogout.addEventListener("click", function() {

        // La idea de esto es hacer el proceso al revés: limpiamos los campos y volvemos a mostrar el formulario de login original
        cajaLogin.style.display = "block";
        zonaBienvenida.style.display = "none";

        inputUser.value = "";
        inputPass.value = "";

    });

}
