import { useEffect, useState, useContext } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; 
import particlesConfig from "./particlesConfig";
import { WarpContext } from "../transitions/WarpContext";

/**
 * Componente que renderiza el fondo interactivo espacial usando tsParticles.
 * Se sitúa en el nivel más bajo (z-index: -1) y reacciona al estado de Warp.
 */
function SpaceBackground() {
  const [init, setInit] = useState(false);
  const { isWarping } = useContext(WarpContext);

  // Inicializa el motor de partículas solo una vez
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      // Carga la versión 'slim' para un mejor rendimiento
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) {
    return null;
  }

  return (
    <div
      className={`warp-container ${isWarping ? "warp-active" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
      }}
    >
      <Particles
        id="tsparticles"
        options={particlesConfig}
        className="w-full h-full"
      />
    </div>
  );
}

export default SpaceBackground;
