// script.js
// Lógica del menú: aplica el ancho de las barras de "transferencia de datos"
// a partir del atributo data-progress de cada tarjeta, en lugar de usar
// estilos inline en el HTML.

document.addEventListener('DOMContentLoaded', () => {
  const barras = document.querySelectorAll('.bar span[data-progress]');

  barras.forEach((barra) => {
    const progreso = barra.getAttribute('data-progress');
    barra.style.width = `${progreso}%`;
  });
});
