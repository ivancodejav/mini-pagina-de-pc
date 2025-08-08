
window.addEventListener('scroll', function () {
  
const nav2 = document.querySelector('.nav2');
if (window.scrollY > 50) {
  
nav2.style.top= '0';

  } else {
    nav2.style.top = '100px';
  }

}
)

  const nav2 = document.querySelector('.nav2');
  const menus = document.querySelector('.menu-desplegable');
  const navbarHeight = 100;
  const nav2Height = 60;

  



window.addEventListener('scroll', () => {
  if (window.scrollY >= navbarHeight) {
    menus.style.top = `${nav2Height}px`;
    menus.style.height = `calc(100% - ${nav2Height}px)`;
  } else {
    menus.style.top = `${navbarHeight + nav2Height}px`;
    menus.style.height = `calc(100% - ${navbarHeight + nav2Height}px)`;
  }
});




const toggleBtn = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-desplegable");
toggleBtn.addEventListener('click', () => {
menu.classList.toggle("activo")



});







// lista bde rutas de imagenes
const imagenes =  [
  "descuentos/ofer1.jpg",
  "descuentos/ofer2.jpg",
  "descuentos/ofer3.jpg",
  "descuentos/ofer4.webp",
  "descuentos/ofer5.jpg",
  "descuentos/ofer6.webp"

];


const img = document.getElementById("imagen-carrusel"); 

img.src = imagenes[0];
let indice = 0 ; 
const next = document.getElementById("next");

function mostrar(index) {
  
img.src = imagenes[index];

}

next.addEventListener("click", () =>  {

indice = (indice + 1) % imagenes.length;
mostrar(indice);

});


const prev = document.getElementById("prev");


prev.addEventListener("click", () => {

indice = (indice - 1 + imagenes.length) % imagenes.length;
mostrar(indice);


});

setInterval (() => {
indice = (indice + 1) % imagenes.length;
mostrar(indice);
},3000);






document.addEventListener("DOMContentLoaded", () => {
  const ubicacionLink = document.getElementById("link-ubicacion");
  const ubicacionSeccion = document.getElementById("ubicacion-seccion");
  const cerrarUbicacion = document.getElementById("cerrar-ubicacion");

  if (ubicacionLink && ubicacionSeccion && cerrarUbicacion) {
    ubicacionLink.addEventListener("click", (e) => {
      e.preventDefault();
      ubicacionSeccion.style.display = "block";
    });

    cerrarUbicacion.addEventListener("click", () => {
      ubicacionSeccion.style.display = "none";
    });
  }
});
