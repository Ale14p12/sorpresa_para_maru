import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { WarpContext } from "../components/transitions/WarpContext";

export function useWarpTransition() {
  const { setIsWarping } = useContext(WarpContext);
  const navigate = useNavigate();

  const warpNavigate = (to) => {
    // 1. Activa el efecto warp (acelera estrellas, etc.)
    setIsWarping(true);

    // 2. Espera a que el efecto llegue a su punto máximo (el flash blanco)
    setTimeout(() => {
      // 3. Cambia de ruta durante el flash
      navigate(to);

      // 4. Termina el efecto gradualmente después de que la página ha cargado
      setTimeout(() => {
        setIsWarping(false);
      }, 500); // Ajustar tiempo de salida
    }, 800); // 800ms de aceleración antes de cambiar de página
  };

  return warpNavigate;
}
