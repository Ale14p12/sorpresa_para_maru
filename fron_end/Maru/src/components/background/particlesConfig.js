/**
 * Configuración para las estrellas espaciales generadas por tsParticles.
 */
const particlesConfig = {
  background: {
    color: {
      value: "#050816", // Fondo azul muy oscuro
    },
  },
  fpsLimit: 120,
  particles: {
    color: {
      value: ["#ffffff", "#add8e6", "#fdfd96"], // Blanco, azul claro y amarillo suave
    },
    links: {
      enable: false, // Sin líneas entre las estrellas
    },
    move: {
      direction: "none", // Dirección aleatoria
      enable: true,
      outModes: {
        default: "out", // Las estrellas reaparecen si salen del área visible
      },
      random: true,
      speed: 0.3, // Movimiento muy lento
      straight: false, // Movimiento no rectilíneo puro para más naturalidad
    },
    number: {
      density: {
        enable: true,
        area: 800, // Controla la densidad en resoluciones más grandes
      },
      value: 300, // Entre 250 y 350 partículas
    },
    opacity: {
      value: { min: 0.2, max: 1 }, // Rango de opacidad
      animation: {
        enable: true, // Efecto de parpadeo (twinkle)
        speed: 1, // Velocidad de parpadeo lenta y relajante
        sync: false, // Parpadeo desincronizado
      },
    },
    shape: {
      type: "circle",
    },
    size: {
      value: { min: 0.5, max: 2 }, // Diferentes tamaños pequeños simulando la distancia
      random: true, // Variación aleatoria
    },
  },
  interactivity: {
    events: {
      onClick: {
        enable: false, // Sin reacción al clic
      },
      onHover: {
        enable: true,
        mode: "bubble", // Las estrellas cercanas reaccionan suavemente
      },
      resize: true, // Se adapta al cambiar el tamaño de la ventana
    },
    modes: {
      bubble: {
        distance: 100, // Distancia de reacción
        size: 3, // Cuánto crecen
        duration: 2, // Suavidad en la reacción
        opacity: 1,
      },
    },
  },
  detectRetina: true, // Optimizado para pantallas de alta densidad
};

export default particlesConfig;
