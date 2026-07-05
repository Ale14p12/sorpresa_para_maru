import { useState, useCallback } from "react";

/**
 * Hook que maneja la interacción de hover en tarjetas del scrapbook.
 * Genera una rotación aleatoria al entrar con el mouse y la limpia al salir,
 * permitiendo que las reglas CSS :nth-child retomen el control.
 *
 * @returns {{ cardStyle: object, handleMouseEnter: function, handleMouseLeave: function }}
 */
function useCardInteraction() {
  const [cardStyle, setCardStyle] = useState({});

  const handleMouseEnter = useCallback(() => {
    const rotation = (Math.random() * 4 - 2).toFixed(1);
    setCardStyle({
      transform: `rotate(${rotation}deg) scale(1.05)`,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCardStyle({});
  }, []);

  return { cardStyle, handleMouseEnter, handleMouseLeave };
}

export default useCardInteraction;
