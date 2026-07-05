import { useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WarpContext } from "./WarpContext";

export function WarpOverlay() {
  const { isWarping } = useContext(WarpContext);

  return (
    <AnimatePresence>
      {isWarping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.3,
            times: [0, 0.5, 1], // El pico de opacidad es muy rápido
            delay: 0.7, // Sincronizado para que ocurra justo antes de cambiar de ruta
            ease: "easeInOut",
          }}
          className="fixed inset-0 bg-white z-[9999] pointer-events-none"
        />
      )}
    </AnimatePresence>
  );
}
