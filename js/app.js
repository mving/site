/* ==========================================================================
   GESTOR GLOBAL DE COMPORTAMIENTO Y ORQUESTADOR DE PORTAL
   Controla la navegación entre pestañas y coordina los inicializadores locales
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Inicialización de componentes estructurales globales
  initMobileMenu();

  // Orquestación e inicio de los módulos específicos de cada pestaña
  if (typeof initInicioTab === "function") initInicioTab();
  if (typeof initInteractiveStops === "function") initInteractiveStops();
  if (typeof initHorariosTab === "function") initHorariosTab();
  if (typeof initAccesibilidadTab === "function") initAccesibilidadTab();
});

/* ==========================================================================
   COMPORTAMIENTO DE MENÚ MÓVIL HANGAR
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    const toggleIcon = toggleBtn.querySelector("path");

    if (isOpen) {
      toggleIcon.setAttribute("d", "M6 18L18 6M6 6l12 12");
      toggleBtn.setAttribute("aria-expanded", "true");
    } else {
      toggleIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}
