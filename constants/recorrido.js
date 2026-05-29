/* ==========================================================================
   CONSTANTES: RECORRIDO E INTERACTIVIDAD DE PARADAS
   Información de estaciones, iconos vectoriales y coordenadas de ruta
   ========================================================================== */

/**
 * Base de datos informativa de las paradas clave de la Línea 9.
 */
const STOPS_DATA = {
  retiro: {
    number: "01",
    name: "Retiro Terminal",
    connections: ["Subte C", "Tren Mitre", "Tren San Martín", "Tren Belgrano Norte", "Terminal Ómnibus"],
    description: "Parada de cabecera norte y origen del recorrido. Conecta con las principales terminales ferroviarias de larga distancia y cercanías de la zona norte del Gran Buenos Aires, así como la principal terminal de ómnibus del país.",
    streets: "Av. Ramos Mejía & Av. del Libertador",
    pointsOfInterest: "Torre de los Ingleses, Plaza Fuerza Aérea, Centro de Trasbordo Retiro",
    accessibility: "Rampa hidráulica de andén, andenes podotáctiles completos, cartelería de alto contraste con braille, guiado sonoro en boletería."
  },
  obelisco: {
    number: "02",
    name: "Metrobús 9 de Julio",
    connections: ["Subte A", "Subte B", "Subte C", "Subte D", "Metrobús"],
    description: "Parada estratégica sobre la icónica Avenida 9 de Julio (Estación Obelisco Sur del Metrobús). Permite el trasbordo directo con cuatro líneas de subterráneo cruzando el nodo central de la Ciudad Autónoma de Buenos Aires.",
    streets: "Av. 9 de Julio & Av. Corrientes",
    pointsOfInterest: "Obelisco, Teatro Colón, Teatro Gran Rex, Diagonal Norte",
    accessibility: "Rampas de acceso a paradas niveladas con la altura del colectivo, señalización luminosa LED dinámica de arribo, refugios techados accesibles."
  },
  constitucion: {
    number: "03",
    name: "Estación Constitución",
    connections: ["Subte C", "Tren Roca", "Línea 9 Colectivo", "Metrobús Sur"],
    description: "Principal nodo de transbordo en el sur de la Ciudad Autónoma de Buenos Aires. Conecta directamente la terminal ferroviaria del Ferrocarril General Roca con la Línea C del subterráneo y la red de Metrobús.",
    streets: "Av. Brasil & Av. Hornos (Plaza Constitución)",
    pointsOfInterest: "Estación Plaza Constitución, Centro de Transbordo Constitución, Barrio San Telmo",
    accessibility: "Acceso nivelado con ascensores de alta capacidad, señalización podotáctil desde el andén de trenes, pantallas LED informativas asistidas acústicamente."
  },
  patricios: {
    number: "04",
    name: "Parque Patricios",
    connections: ["Subte H", "Red de Colectivos"],
    description: "Ubicada en el Distrito Tecnológico de la ciudad. Conecta de manera directa con la Línea H de subterráneos y permite el flujo de trabajadores del polo de innovación y oficinas gubernamentales.",
    streets: "Av. Caseros & Av. Almafuerte",
    pointsOfInterest: "Sede de Gobierno de la Ciudad (Edificio Foster), Parque Patricios, Hospital Penna",
    accessibility: "Paradas con refugio inteligente adaptadas para sillas de ruedas, botón de alerta accesible a baja altura, señalización táctil de recorrido."
  },
  puentealsina: {
    number: "05",
    name: "Puente Alsina",
    connections: ["Red de Colectivos Lanús"],
    description: "Límite geográfico y estratégico que divide la Capital Federal (CABA) de la Provincia de Buenos Aires (Lanús) cruzando el Riachuelo. Estación neurálgica de trasbordo.",
    streets: "Av. Amancio Alcorta & Av. Remedios de Escalada",
    pointsOfInterest: "Puente Alsina histórico, Riachuelo, Complejo Municipal Alsina",
    accessibility: "Acceso peatonal mejorado con rampas en las cabeceras del puente, iluminación LED de alta potencia para seguridad nocturna, refugios adaptados."
  },
  lanus: {
    number: "06",
    name: "Lanús Centro",
    connections: ["Tren Roca", "Estación Lanús"],
    description: "Parada clave en el corazón del partido de Lanús. Permite el transbordo de miles de usuarios del Tren Roca y otras líneas municipales que se desplazan internamente por la zona sur del conurbano.",
    streets: "Av. Hipólito Yrigoyen & 25 de Mayo",
    pointsOfInterest: "Centro comercial de Lanús, Municipalidad de Lanús, Plaza Belgrano",
    accessibility: "Andenes elevados a nivel de colectivos de piso bajo, personal de asistencia a la movilidad de guardia permanente, cruces peatonales accesibles con semáforo sonoro."
  },
  caraza: {
    number: "07",
    name: "Villa Caraza",
    connections: ["Terminal de Línea 9"],
    description: "Cabecera sur y terminal del recorrido de la Línea 9. Ubicada en la zona residencial e industrial de Villa Caraza, garantizando la conectividad de los trabajadores y familias desde el conurbano bonaerense.",
    streets: "Coronel Castro & Av. General Hornos",
    pointsOfInterest: "Terminal de Operaciones Gral. Tomás Guido, Polideportivo Caraza, Plaza Villa Caraza",
    accessibility: "Terminal totalmente accesible con rampas de ingreso al playón, sanitarios adaptados de uso público, cartelería de guiado interactiva."
  }
};

// Iconos SVG para las conexiones de transporte
const ICON_SVGS = {
  "Subte C": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 17V7h4a3 3 0 0 1 0 6H7"/></svg>`,
  "Subte A": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 17l5-10 5 10M9 13h6"/></svg>`,
  "Subte B": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h6a3 3 0 0 1 0 6H7m0 0h6a3 3 0 0 1 0 6H7m0-12v12"/></svg>`,
  "Subte D": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h4a5 5 0 0 1 0 10H7V7z"/></svg>`,
  "Subte H": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7v10M17 7v10M7 12h10"/></svg>`,
  "Tren Mitre": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10m-16 0v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4m-16 0h16M8 8h8M8 12h8"/></svg>`,
  "Tren San Martín": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10m-16 0v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4m-16 0h16M8 8h8M8 12h8"/></svg>`,
  "Tren Belgrano Norte": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10m-16 0v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4m-16 0h16M8 8h8M8 12h8"/></svg>`,
  "Tren Roca": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10m-16 0v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4m-16 0h16M8 8h8M8 12h8"/></svg>`,
  "Terminal Ómnibus": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="15" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M3 13h18"/></svg>`,
  "Línea 9 Colectivo": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="15" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M3 13h18"/></svg>`,
  "Metrobús Sur": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2m0 0c0 1.7 1.3 3 3 3s3-1.3 3-3m-6 0h6m4 0c0 1.7 1.3 3 3 3s3-1.3 3-3"/></svg>`,
  "Metrobús": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2m0 0c0 1.7 1.3 3 3 3s3-1.3 3-3m-6 0h6m4 0c0 1.7 1.3 3 3 3s3-1.3 3-3"/></svg>`,
  "Red de Colectivos": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="15" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M3 13h18"/></svg>`,
  "Red de Colectivos Lanús": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="15" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M3 13h18"/></svg>`,
  "Terminal de Línea 9": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0h2M5 21H3m14 0h-4M7 21h4m2 0v-4H11v4"/></svg>`
};

// TODO: Revisar por que no hace la linea
const PATH_OFFSETS = {
  retiro: 725,
  obelisco: 625,
  constitucion: 495,
  patricios: 380,
  puentealsina: 238,
  lanus: 116,
  caraza: 0
};
