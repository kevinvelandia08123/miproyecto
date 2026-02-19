/* ============================================================
   LOGIN CONECTA SERVICIO - JAVASCRIPT
   Archivo encargado de validar el formulario
============================================================ */

// Capturamos el formulario
const form = document.getElementById("loginForm");

// Capturamos el párrafo donde se mostrará el mensaje
const mensaje = document.getElementById("mensaje");

// Evento cuando el usuario presiona "Ingresar"
form.addEventListener("submit", function (event) {

    // Evita que la página se recargue
    event.preventDefault();

    // Capturamos los valores ingresados
    let correo = document.getElementById("correo").value;
    let password = document.getElementById("password").value;

    // Validación simple
    if (correo === "admin@conecta.com" && password === "1234") {
        mensaje.style.color = "green";
        mensaje.textContent = "✅ Login exitoso. Bienvenido a Conecta Servicio.";
    } else {
        mensaje.style.color = "red";
        mensaje.textContent = "❌ Datos incorrectos. Intente nuevamente.";
    }
});
