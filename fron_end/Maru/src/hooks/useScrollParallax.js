import { useEffect, useRef } from "react";

/**
 * Hook que aplica un efecto parallax a los elementos .floating-note
 * dentro de un contenedor referenciado. Cada nota se mueve a velocidad
 * diferente basada en su índice para crear profundidad visual.
 *
 * @returns {React.RefObject} Ref para asignar al contenedor de notas.
 */
function useScrollParallax() {
  const containerRef = useRef(null);

  useEffect(() => {
    function handleScroll() {
      if (!containerRef.current) return;

      const scrolled = window.pageYOffset;
      const floaters =
        containerRef.current.querySelectorAll(".floating-note");

      floaters.forEach((element, index) => {
        const speed = 0.05 + index * 0.02;
        element.style.marginTop = `${-(scrolled * speed)}px`;
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return containerRef;
}

export default useScrollParallax;
