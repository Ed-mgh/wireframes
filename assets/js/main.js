/**
 * Rutea Wireframes HTML
 * Funciones simples para navegación visual: menú móvil, sidebar y filtro de tablas.
 * No procesa formularios ni valida datos.
 */
function toggleMenu() {
  var menu = document.getElementById('navbar-menu');
  if (menu) menu.classList.toggle('activo');
}

function toggleSidebar() {
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebar-overlay');
  if (sidebar) sidebar.classList.toggle('activo');
  if (overlay) overlay.classList.toggle('activo');
}

document.addEventListener('click', function(e) {
  var menu = document.getElementById('navbar-menu');
  var toggle = document.querySelector('.navbar-toggle');
  if (menu && toggle && menu.classList.contains('activo')) {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) menu.classList.remove('activo');
  }
});

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.buscador-tabla').forEach(function(input) {
    input.addEventListener('keyup', function() {
      var filtro = input.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      var panel = input.closest('.panel');
      var tabla = panel ? panel.querySelector('.admin-tabla tbody') : null;
      if (!tabla) return;
      tabla.querySelectorAll('tr').forEach(function(fila) {
        var texto = fila.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        fila.style.display = texto.indexOf(filtro) > -1 ? '' : 'none';
      });
    });
  });
});
