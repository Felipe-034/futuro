// Manejo del envío del formulario de diagnóstico
const formulario = document.getElementById('form-averia');
const mensajeConfirmacion = document.getElementById('mensaje-confirmacion');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('nombre').value;
    const dispositivo = document.getElementById('dispositivo').value;

    // Muestra un aviso personalizado al cliente
    mensajeConfirmacion.textContent = `¡Gracias, ${nombre}! Hemos recibido tu consulta sobre tu ${dispositivo}. Te contactaremos hoy mismo para darte solución en Sinarcas.`;
    mensajeConfirmacion.classList.remove('oculto');

    // Limpia los campos del formulario
    formulario.reset();
});

// Desplazamiento suave al hacer clic en los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();
        const destino = document.querySelector(this.getAttribute('href'));
        if (destino) {
            destino.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
