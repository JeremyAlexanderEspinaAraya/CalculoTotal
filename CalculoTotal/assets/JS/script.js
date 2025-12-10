const precio = 4000000;

const precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;

let cantidadTotal = document.querySelector(".cantidad");
let valorTotal = document.querySelector(".valor-total");

const btnmas = document.querySelector(".btnmas");
const btnmenos = document.querySelector(".btnmenos");

btnmenos.addEventListener("click", () => {
  valorTotal.innerHTML = Number(cantidadTotal.innerHTML) * Number(precio);
});

btnmas.addEventListener("click", () => {
  valorTotal.innerHTML = Number(cantidadTotal.innerHTML) * Number(precio);
});
