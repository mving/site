/* ==========================================================================
   MÓDULO: RECORRIDO E INTERACTIVIDAD DE PARADAS
   Control del listado de paradas y trazado esquemático SVG interactivo
   ========================================================================== */

/**
 * Inicializa el comportamiento interactivo del mapa y la lista de paradas.
 */
function initInteractiveStops() {
  const stopButtons = document.querySelectorAll(".l9-timeline-stop-btn");
  const mapNodes = document.querySelectorAll(".map-node");
  const mapLabels = document.querySelectorAll(".map-label");
  const activeRoutePath = document.querySelector(".map-route-active");

  if (stopButtons.length === 0) return;

  const updateStopDetails = (stopKey) => {
    const data = STOPS_DATA[stopKey];
    if (!data) return;

    // Captura de elementos DOM del panel lateral
    const dBadge = document.querySelector(".l9-details-badge");
    const dTitle = document.querySelector(".l9-details-title");
    const dDesc = document.querySelector(".l9-details-desc");
    const dStreets = document.getElementById("l9-stop-detail-streets");
    const dPoints = document.getElementById("l9-stop-detail-points");
    const dAccess = document.getElementById("l9-stop-detail-accessibility");
    const dConnections = document.querySelector(".l9-details-connections");

    if (!dTitle) return;

    // Transición suave de fundido antes de inyectar contenidos
    const contentBody = document.querySelector(".l9-details-card");
    contentBody.style.opacity = "0.2";
    contentBody.style.transform = "scale(0.99)";
    contentBody.style.transition = "all 0.15s ease";

    setTimeout(() => {
      // Inyección de textos e información descriptiva
      dBadge.textContent = `PARADA ESTACIÓN #${data.number}`;
      dTitle.textContent = data.name;
      dDesc.textContent = data.description;
      dStreets.textContent = data.streets;
      dPoints.textContent = data.pointsOfInterest;
      dAccess.textContent = data.accessibility;

      // Inyección de badges de conexión de transporte
      dConnections.innerHTML = "";
      data.connections.forEach(conn => {
        const pill = document.createElement("div");
        pill.className = "l9-conn-pill";
        const iconSVG = ICON_SVGS[conn] || `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>`;
        pill.innerHTML = `${iconSVG} <span>${conn}</span>`;
        dConnections.appendChild(pill);
      });

      // Restauración de opacidad
      contentBody.style.opacity = "1";
      contentBody.style.transform = "scale(1)";
    }, 150);

    // Sincronización del estado seleccionado en los botones de la lista lateral
    stopButtons.forEach(btn => {
      if (btn.getAttribute("data-stop") === stopKey) {
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      }
    });

    // Sincronización del estado activo en los nodos y etiquetas del plano SVG
    mapNodes.forEach(node => {
      if (node.getAttribute("data-stop") === stopKey) {
        node.classList.add("active");
      } else {
        node.classList.remove("active");
      }
    });

    mapLabels.forEach(label => {
      if (label.getAttribute("data-stop") === stopKey) {
        label.classList.add("active");
      } else {
        label.classList.remove("active");
      }
    });

    // Animación de dibujo interactivo de la ruta activa neón en el SVG
    if (activeRoutePath) {
      const targetOffset = PATH_OFFSETS[stopKey];
      activeRoutePath.style.transition = "stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
      activeRoutePath.style.strokeDashoffset = targetOffset.toString();
    }
  };

  // Asigna escuchadores de evento click a la lista lateral de paradas
  stopButtons.forEach(button => {
    button.addEventListener("click", () => {
      const stopKey = button.getAttribute("data-stop");
      updateStopDetails(stopKey);
    });
  });

  // Asigna escuchadores de evento click a los nodos interactivos del mapa SVG
  mapNodes.forEach(node => {
    node.addEventListener("click", () => {
      const stopKey = node.getAttribute("data-stop");
      updateStopDetails(stopKey);
    });
  });

  // Carga la parada por defecto (Constitución) al iniciar el módulo
  updateStopDetails("constitucion");

  // Inicializa las pestañas del itinerario de ramales
  initRamalTabs();
}

/**
 * Controla el intercambio de pestañas para mostrar los recorridos específicos por calle de cada ramal.
 */
function initRamalTabs() {
  const ramalButtons = document.querySelectorAll(".ramal-tab-btn");
  const ramalContents = document.querySelectorAll(".ramal-content");

  if (ramalButtons.length === 0) return;

  ramalButtons.forEach(button => {
    button.addEventListener("click", () => {
      const targetRamal = button.getAttribute("data-ramal");
      if (!targetRamal) return;

      // Actualizar estado activo en los botones selectores
      ramalButtons.forEach(btn => {
        if (btn.getAttribute("data-ramal") === targetRamal) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      // Alternar la visibilidad de las descripciones de calles correspondientes
      ramalContents.forEach(content => {
        if (content.id === targetRamal) {
          content.classList.add("active");
        } else {
          content.classList.remove("active");
        }
      });
    });
  });
}
