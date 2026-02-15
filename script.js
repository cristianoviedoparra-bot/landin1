// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', (event) => {
        // Evitar que la página se recargue
        event.preventDefault();

        // Obtener datos del formulario
        const nombre = document.getElementById('nombre').value;

        // Mostrar un mensaje de éxito simple
        alert(`Gracias, ${nombre}. Hemos recibido su mensaje y nos pondremos en contacto pronto.`);
        
        // Limpiar el formulario
        form.reset();
    });
});