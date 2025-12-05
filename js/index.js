// Importaciones de módulos
// import { productos } from "./productos.js"; // si querés usar un JS en vez de JSON
import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

// Esperar a que el DOM esté cargado
document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("contenedor-tarjetas");

  // Inicializar carrito desde storage
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  // Pedir productos al json con fetch
  fetch("./data/productos.json")
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Error HTTP status: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      // Renderizar cada producto
      data.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta-producto");

        // Imagen
        const img = document.createElement("img");
        img.src = `./${producto.img}`;
        img.alt = producto.nombre;

        // Título
        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        // Precio
        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio}`;

        // Botón
        const boton = document.createElement("button");
        boton.classList.add("btn");
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", () => {
          agregarAlCarrito(producto);
        });

        // Armar tarjeta
        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(boton);

        // Insertar en el contenedor
        contenedor.appendChild(tarjeta);
      });
    })
    .catch((err) => {
      console.log(err);
    });
});
