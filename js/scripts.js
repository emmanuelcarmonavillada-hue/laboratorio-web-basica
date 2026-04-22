const botonMensaje = document.getElementById("botonMensaje");
const mensajeCampo = document.getElementById("mensajeCampo");
const formulario = document.getElementById("formulario");
const respuestaFormulario = document.getElementById("respuestaFormulario");

botonMensaje.addEventListener("click", function () {
    mensajeCampo.textContent = "Bienvenido a la vida rural, aquí todo es natural, fresco y lleno de calma.";
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    respuestaFormulario.textContent = `Gracias, ${nombre}. Tu mensaje fue enviado correctamente.`;
    formulario.reset();
});
