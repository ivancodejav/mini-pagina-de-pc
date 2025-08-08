const products = [
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "AMD Ryzen 9 5900X", price: 420, img: "https://via.placeholder.com/200" },
    { name: "Intel i5 12400F", price: 200, img: "https://via.placeholder.com/200" },
    { name: "AMD Ryzen 5 5600", price: 180, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "AMD Ryzen 9 5900X", price: 420, img: "https://via.placeholder.com/200" },
    { name: "Intel i5 12400F", price: 200, img: "https://via.placeholder.com/200" },
    { name: "AMD Ryzen 5 5600", price: 180, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "AMD Ryzen 9 5900X", price: 420, img: "https://via.placeholder.com/200" },
    { name: "Intel i5 12400F", price: 200, img: "https://via.placeholder.com/200" },
    { name: "AMD Ryzen 5 5600", price: 180, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" },
    { name: "Intel i7 13700K", price: 450, img: "https://via.placeholder.com/200" }
];

const productsPerPage = 16;
let currentPage = 1;

function displayProducts(page) {
    const container = document.getElementById("product-container");
    container.innerHTML = "";
    
    const start = (page - 1) * productsPerPage;
    const end = start + productsPerPage;
    const pageProducts = products.slice(start, end);
    
    pageProducts.forEach(p => {
        container.innerHTML += `
            <div class="producto">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>$${p.price}</p>
            </div>
        `;
    });
}

function changePage(page) {
    currentPage = page;
    displayProducts(page);
}

displayProducts(currentPage);


// resaltar el boton selecionado

function changePage(page) {
    currentPage = page;
    displayProducts(page);

    // Marcar botón activo
    document.querySelectorAll(".paginacion a").forEach(a => a.classList.remove("active"));
    document.querySelector(`.paginacion a:nth-child(${page})`).classList.add("active");

    // Subir al inicio de la sección de productos
    document.querySelector(".tienda").scrollIntoView({ behavior: "smooth" });
}
