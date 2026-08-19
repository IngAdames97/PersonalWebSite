document.addEventListener('DOMContentLoaded', () => {

  // Año dinámico en el pie de página
  const anioActual = document.getElementById('anioActual');
  if (anioActual) anioActual.textContent = new Date().getFullYear();

  // Toggle del índice en pantallas pequeñas
  const indice = document.querySelector('.indice');
  const toggle = document.getElementById('indiceToggle');

  if (toggle && indice) {
    toggle.addEventListener('click', () => {
      const abierto = indice.classList.toggle('abierto');
      toggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });

    // Cerrar el índice al elegir una sección (solo en móvil)
    indice.querySelectorAll('.indice-link').forEach(link => {
      link.addEventListener('click', () => {
        indice.classList.remove('abierto');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Resaltar la sección activa en el índice al hacer scroll
  const secciones = document.querySelectorAll('.seccion');
  const enlaces = document.querySelectorAll('.indice-link');

  const marcarActivo = (id) => {
    enlaces.forEach(enlace => {
      enlace.classList.toggle('activo', enlace.dataset.section === id);
    });
  };

  if ('IntersectionObserver' in window && secciones.length) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          marcarActivo(entrada.target.dataset.section);
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

    secciones.forEach(seccion => observador.observe(seccion));
  }
});
