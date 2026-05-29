// Lógica de recorrido y paradas interactivas

function initInteractiveStops() {
  const stopButtons = document.querySelectorAll(".l9-timeline-stop-btn");
  const mapNodes = document.querySelectorAll(".map-node");
  const mapLabels = document.querySelectorAll(".map-label");
  const activeRoutePath = document.querySelector(".map-route-active");

  if (stopButtons.length === 0) return;

  const updateStopDetails = (stopKey) => {
    const data = STOPS_DATA[stopKey];
    if (!data) return;

    // Elementos del panel de detalles
    const dBadge = document.querySelector(".l9-details-badge");
    const dTitle = document.querySelector(".l9-details-title");
    const dDesc = document.querySelector(".l9-details-desc");
    const dStreets = document.getElementById("l9-stop-detail-streets");
    const dPoints = document.getElementById("l9-stop-detail-points");
    const dAccess = document.getElementById("l9-stop-detail-accessibility");
    const dConnections = document.querySelector(".l9-details-connections");

    if (!dTitle) return;

    // Efecto visual al actualizar
    const contentBody = document.querySelector(".l9-details-card");
    contentBody.style.opacity = "0.2";
    contentBody.style.transform = "scale(0.99)";
    contentBody.style.transition = "all 0.15s ease";

    setTimeout(() => {
      // Inyectar datos de la parada
      dBadge.textContent = `PARADA ESTACIÓN #${data.number}`;
      dTitle.textContent = data.name;
      dDesc.textContent = data.description;
      dStreets.textContent = data.streets;
      dPoints.textContent = data.pointsOfInterest;
      dAccess.textContent = data.accessibility;

      // Inyectar conexiones de transporte
      dConnections.innerHTML = "";
      data.connections.forEach(conn => {
        const pill = document.createElement("div");
        pill.className = "l9-conn-pill";
        const iconSVG = ICON_SVGS[conn] || `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>`;
        pill.innerHTML = `${iconSVG} <span>${conn}</span>`;
        dConnections.appendChild(pill);
      });

      contentBody.style.opacity = "1";
      contentBody.style.transform = "scale(1)";
    }, 150);

    // Marcar parada activa en la lista lateral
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

    // Marcar parada activa en el mapa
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

    // Actualizar trazo de ruta si aplica
    if (activeRoutePath) {
      const targetOffset = PATH_OFFSETS[stopKey];
      activeRoutePath.style.transition = "stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
      activeRoutePath.style.strokeDashoffset = targetOffset.toString();
    }
  };

  // Eventos para los botones de las paradas
  stopButtons.forEach(button => {
    button.addEventListener("click", () => {
      const stopKey = button.getAttribute("data-stop");
      updateStopDetails(stopKey);
    });
  });

  // Eventos para los nodos del mapa
  mapNodes.forEach(node => {
    node.addEventListener("click", () => {
      const stopKey = node.getAttribute("data-stop");
      updateStopDetails(stopKey);
    });
  });

  // Constitución activa por defecto
  updateStopDetails("constitucion");

  // Inicia lógica de ramales
  initRamalTabs();
}

// Intercambio de ramales (A, B y C)
function initRamalTabs() {
  const ramalButtons = document.querySelectorAll(".ramal-tab-btn");
  const ramalContents = document.querySelectorAll(".ramal-content");

  if (ramalButtons.length === 0) return;

  ramalButtons.forEach(button => {
    button.addEventListener("click", () => {
      const targetRamal = button.getAttribute("data-ramal");
      if (!targetRamal) return;

      ramalButtons.forEach(btn => {
        if (btn.getAttribute("data-ramal") === targetRamal) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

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
