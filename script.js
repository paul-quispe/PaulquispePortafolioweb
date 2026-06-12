// Mensaje de bienvenida en consola
console.log("Portafolio cargado correctamente");

// Animación al hacer scroll
const secciones = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    secciones.forEach(seccion => {
        const posicion = seccion.getBoundingClientRect().top;
        const pantalla = window.innerHeight / 1.3;

        if (posicion < pantalla) {
            seccion.classList.add("mostrar");
        }
    });
});

// Mostrar año actual automáticamente
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} - Portafolio Personal de Paul Quispe Huillcaya`;
}