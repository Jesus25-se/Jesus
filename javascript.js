(function () {
const fechaEl = document.getElementById('fecha');
const anioEl = document.getElementById('anio');
if (fechaEl) fechaEl.textContent = new Date().toLocaleString();
if (anioEl) anioEl.textContent = new Date().getFullYear();


const btn = document.getElementById('btnEnviar');
if (btn) btn.addEventListener('click', function () {
alert('Gracias — formulario simulado.');
});
})();