import AppRoutes from "./routes/AppRoutes";
import { WarpProvider } from "./components/transitions/WarpContext";
import { WarpOverlay } from "./components/transitions/WarpOverlay";
import SpaceBackground from "./components/background/SpaceBackground";

/**
 * Componente raíz de la aplicación.
 * Provee el contexto de Warp, renderiza el fondo estelar globalmente,
 * los overlays de transición y el enrutador.
 */
function App() {
  return (
    <WarpProvider>
      <SpaceBackground />
      <WarpOverlay />
      <AppRoutes />
    </WarpProvider>
  );
}

export default App;
