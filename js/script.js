function cambiarTema() {
    document.body.classList.toggle("oscuro");
}

document.getElementById("formulario-contacto")
.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    document.getElementById("resultado").innerHTML =
        `✓ Gracias por contactarme, ${nombre}. Tu mensaje ha sido recibido.`;

    this.reset();
});



