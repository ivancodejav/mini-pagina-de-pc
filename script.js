
// SCROLL NAVBAR SECUNDARIO

const nav2 = document.querySelector('.nav2');
const menus = document.querySelector('.menu-desplegable');
const navbarHeight = 100;
const nav2Height = 60;

window.addEventListener('scroll', () => {
  // Mostrar nav2 pegado al top después de scroll
  nav2.style.top = window.scrollY > 50 ? '0' : '100px';

  // Ajuste de menú desplegable
  if (window.scrollY >= navbarHeight) {
    menus.style.top = `${nav2Height}px`;
    menus.style.height = `calc(100% - ${nav2Height}px)`;
  } else {
    menus.style.top = `${navbarHeight + nav2Height}px`;
    menus.style.height = `calc(100% - ${navbarHeight + nav2Height}px)`;
  }
});

// TOGGLE MENU DESPLEGABLE

const toggleBtn = document.getElementById("menu-toggle");
toggleBtn.addEventListener('click', () => {
  menus.classList.toggle("activo");
});

// CARRUSEL DE IMÁGENES

const imagenes = [
  "descuentos/ofer1.jpg",
  "descuentos/ofer2.jpg",
  "descuentos/ofer3.jpg",
  "descuentos/ofer4.webp",
  "descuentos/ofer5.jpg",
  "descuentos/ofer6.webp"
];

const imgCarrusel = document.getElementById("imagen-carrusel");
let indice = 0;

function mostrarImagen(index) {
  imgCarrusel.src = imagenes[index];
}

// Botones siguiente / anterior
document.getElementById("next").addEventListener("click", () => {
  indice = (indice + 1) % imagenes.length;
  mostrarImagen(indice);
});

document.getElementById("prev").addEventListener("click", () => {
  indice = (indice - 1 + imagenes.length) % imagenes.length;
  mostrarImagen(indice);
});

// Cambio automático cada 3 segundos
setInterval(() => {
  indice = (indice + 1) % imagenes.length;
  mostrarImagen(indice);
}, 3000);


// MODAL UBICACIÓN

document.addEventListener("DOMContentLoaded", () => {
  const ubicacionLink = document.getElementById("link-ubicacion");
  const ubicacionSeccion = document.getElementById("ubicacion-seccion");
  const cerrarUbicacion = document.getElementById("cerrar-ubicacion");

  if (ubicacionLink && ubicacionSeccion && cerrarUbicacion) {
    ubicacionLink.addEventListener("click", (e) => {
      e.preventDefault();
      ubicacionSeccion.style.display = "block";
      ubicacionSeccion.style.opacity = 0;
      setTimeout(() => (ubicacionSeccion.style.opacity = 1), 10); // efecto fade
    });

    cerrarUbicacion.addEventListener("click", () => {
      ubicacionSeccion.style.opacity = 0;
      setTimeout(() => (ubicacionSeccion.style.display = "none"), 300);
    });
  }
});
