/* ==========================================================================
   MÓDULO: INICIO / PORTADA
   Funcionalidades generales de la página de aterrizaje de la Línea 9
   ========================================================================== */

/**
 * Inicializa los componentes interactivos de la portada de inicio.
 */
function initInicioTab() {
  updateLocalGreeting();
}

/**
 * Genera un saludo dinámico según la hora local del dispositivo del pasajero.
 */
function updateLocalGreeting() {
  const badgeText = document.querySelector("#cover-badge-box span:last-child");
  if (!badgeText) return;

  const currentHour = new Date().getHours();
  let greeting = INICIO_CONSTANTS.GREETING_DEFAULT;

  if (currentHour >= 6 && currentHour < 13) {
    greeting = INICIO_CONSTANTS.GREETING_MORNING;
  } else if (currentHour >= 13 && currentHour < 20) {
    greeting = INICIO_CONSTANTS.GREETING_AFTERNOON;
  } else {
    greeting = INICIO_CONSTANTS.GREETING_NIGHT;
  }

  badgeText.textContent = greeting;
}
