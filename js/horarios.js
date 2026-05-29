/* ==========================================================================
   MÓDULO: HORARIOS Y FRECUENCIAS
   Simulación y visualización del cronograma de salidas de la Línea 9
   ========================================================================== */

/**
 * Inicializa la interactividad de la pestaña de horarios y frecuencias.
 */
function initHorariosTab() {
  simulateLiveServiceStatus();
  // Actualiza estados dinámicamente según el intervalo definido
  setInterval(simulateLiveServiceStatus, HORARIOS_CONSTANTS.UPDATE_INTERVAL);
}

/**
 * Simula fluctuaciones realistas en el estado del tráfico y demoras en tiempo real.
 */
function simulateLiveServiceStatus() {
  const rows = document.querySelectorAll("#l9-schedules-table tbody tr");
  if (rows.length === 0) return;

  rows.forEach(row => {
    const statusCell = row.querySelector("td:last-child");
    if (!statusCell) return;

    // Genera un estado aleatorio realista usando probabilidades constantes
    const rand = Math.random();
    
    if (rand < HORARIOS_CONSTANTS.PROB_A_TIEMPO) {
      statusCell.innerHTML = HORARIOS_CONSTANTS.TEMPLATE_A_TIEMPO;
    } else if (rand < HORARIOS_CONSTANTS.PROB_DEMORA_VAR) {
      const delayMins = Math.floor(Math.random() * 5) + 1;
      statusCell.innerHTML = HORARIOS_CONSTANTS.TEMPLATE_DEMORA_VAR(delayMins);
    } else {
      statusCell.innerHTML = HORARIOS_CONSTANTS.TEMPLATE_DEMORA_FIJA;
    }
  });
}
