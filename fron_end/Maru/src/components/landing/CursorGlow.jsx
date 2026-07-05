import { useState, useEffect } from "react";

/**
 * Resplandor sutil que sigue el cursor del usuario.
 * Se activa al primer movimiento del mouse.
 */
function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <div
      className="fixed pointer-events-none w-64 h-64 rounded-full bg-primary/5 blur-[80px] z-50 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
      style={{ left: pos.x, top: pos.y, opacity: visible ? 1 : 0 }}
    />
  );
}

export default CursorGlow;
