/* ==========================================================================
   CONSTANTES: HORARIOS Y FRECUENCIAS
   Parámetros del temporizador y plantillas de simulación de demoras en vivo
   ========================================================================== */

const HORARIOS_CONSTANTS = {
  UPDATE_INTERVAL: 15000,
  PROB_A_TIEMPO: 0.75,
  PROB_DEMORA_VAR: 0.92,
  TEMPLATE_A_TIEMPO: '<span class="badge badge-success">A Tiempo</span>',
  TEMPLATE_DEMORA_FIJA: '<span class="badge badge-primary">Demora 7 min</span>',
  TEMPLATE_DEMORA_VAR: (mins) => `<span class="badge badge-warning">Demora ${mins} min</span>`
};
