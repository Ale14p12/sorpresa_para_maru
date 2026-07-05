/**
 * Fondo animado cósmico que reemplaza el <webgl-shader> original.
 * Usa gradientes radiales con animaciones CSS para un efecto de nebulosa viva.
 */
function CosmicBackground() {
  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <div className="relative w-full h-full overflow-hidden opacity-40">
        {/* Nebulosa principal — púrpura/violeta */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[120px] top-[10%] left-[20%]"
          style={{
            background:
              "radial-gradient(circle, rgba(210,188,250,0.3) 0%, transparent 70%)",
            animation: "cosmic-drift 20s ease-in-out infinite",
          }}
        />

        {/* Nebulosa secundaria — dorado/ámbar */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[100px] top-[40%] right-[10%]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,219,159,0.25) 0%, transparent 70%)",
            animation: "cosmic-drift-reverse 25s ease-in-out infinite",
          }}
        />

        {/* Nebulosa terciaria — azul profundo */}
        <div
          className="absolute w-[400px] h-[400px] rounded-full blur-[80px] bottom-[20%] left-[40%]"
          style={{
            background:
              "radial-gradient(circle, rgba(236,217,255,0.2) 0%, transparent 70%)",
            animation: "cosmic-drift 30s ease-in-out infinite",
          }}
        />

        {/* Partículas/estrellas — puntos de luz */}
        <div
          className="absolute w-1 h-1 rounded-full bg-primary top-[15%] left-[45%]"
          style={{ animation: "twinkle 3s ease-in-out infinite" }}
        />
        <div
          className="absolute w-0.5 h-0.5 rounded-full bg-secondary top-[35%] left-[70%]"
          style={{ animation: "twinkle 4s ease-in-out infinite 1s" }}
        />
        <div
          className="absolute w-1 h-1 rounded-full bg-primary top-[60%] left-[25%]"
          style={{ animation: "twinkle 5s ease-in-out infinite 2s" }}
        />
        <div
          className="absolute w-0.5 h-0.5 rounded-full bg-tertiary top-[80%] left-[55%]"
          style={{ animation: "twinkle 3.5s ease-in-out infinite 0.5s" }}
        />
        <div
          className="absolute w-1 h-1 rounded-full bg-primary top-[25%] left-[85%]"
          style={{ animation: "twinkle 4.5s ease-in-out infinite 1.5s" }}
        />
      </div>
    </div>
  );
}

export default CosmicBackground;
