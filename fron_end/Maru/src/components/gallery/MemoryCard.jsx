import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PropTypes from "prop-types";
import useCardInteraction from "../../hooks/useCardInteraction";
import Icon from "../common/Icon";

/**
 * Tarjeta individual del scrapbook cósmico.
 * Implementa animaciones que simulan fenómenos del universo físicamente.
 */
function MemoryCard({ 
  imageUrl, 
  imageAlt, 
  title, 
  aspectRatio, 
  animationType = "meteor",
  frontTitle = "Una estrella",
  iconName = "star"
}) {
  const { cardStyle, handleMouseEnter, handleMouseLeave } = useCardInteraction();
  const [isRevealed, setIsRevealed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (isRevealed || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 2000); // Bloqueo ampliado para animaciones cósmicas
    setIsRevealed(true);
  };

  const handleMouseEnterCard = (e) => {
    handleMouseEnter(e);
    setIsHovered(true);
  };

  const handleMouseLeaveCard = (e) => {
    handleMouseLeave(e);
    setIsHovered(false);
  };

  // Colección de transiciones del universo
  const animStyles = {
    // 1. Estrella Fugaz (Meteor): Cruza rapidísimo en horizontal
    meteor: {
      container: { rotateY: 0, rotateX: 0 },
      front: { x: isRevealed ? "150%" : "0%", opacity: isRevealed ? 0 : 1, filter: isRevealed ? "blur(10px)" : "blur(0px)" },
      frontStyle: { backfaceVisibility: "visible", zIndex: 10 },
      back: { x: isRevealed ? "0%" : "-150%", opacity: isRevealed ? 1 : 0, filter: isRevealed ? "blur(0px)" : "blur(10px)" },
      backStyle: { backfaceVisibility: "visible", transform: "none" },
      transition: { duration: 1, type: "spring", bounce: 0.3 }
    },
    // 2. Cometa (Comet): Disparo vertical hacia arriba con estiramiento
    comet: {
      container: { rotateY: 0, rotateX: 0 },
      front: { y: isRevealed ? "-150%" : "0%", scaleY: isRevealed ? 1.5 : 1, opacity: isRevealed ? 0 : 1 },
      frontStyle: { backfaceVisibility: "visible", zIndex: 10 },
      back: { y: isRevealed ? "0%" : "150%", scaleY: isRevealed ? 1 : 1.5, opacity: isRevealed ? 1 : 0 },
      backStyle: { backfaceVisibility: "visible", transform: "none" },
      transition: { duration: 1.2, ease: [0.68, -0.1, 0.27, 1.2] } 
    },
    // 3. Supernova: Explosión de luz cegadora y expansión masiva
    supernova: {
      container: { zIndex: isRevealed ? 50 : 1 },
      front: { 
        scale: isRevealed ? [1, 1.8, 3] : 1, 
        opacity: isRevealed ? [1, 1, 0] : 1, 
        filter: isRevealed ? ["brightness(1)", "brightness(4) blur(10px)", "brightness(8) blur(30px)"] : "brightness(1)"
      },
      frontStyle: { backfaceVisibility: "visible", zIndex: 10 },
      back: { 
        scale: isRevealed ? [0.6, 1.2, 1] : 0.8, 
        opacity: isRevealed ? [0, 1, 1] : 0,
        filter: isRevealed ? ["brightness(8) blur(30px)", "brightness(3) blur(10px)", "brightness(1) blur(0px)"] : "brightness(1)"
      },
      backStyle: { backfaceVisibility: "visible", transform: "none" },
      transition: { duration: 1.8, ease: "easeInOut", times: [0, 0.5, 1] }
    },
    // 4. Galaxia (Galaxy): Espiral cósmica (Rotación 3D lenta y giro Z)
    galaxy: {
      container: { rotateY: isRevealed ? 180 : 0, rotateZ: isRevealed ? 180 : 0, scale: isRevealed ? [1, 0.5, 1] : 1 },
      front: { opacity: isRevealed ? 0 : 1, transition: { duration: 0.9 } },
      frontStyle: { backfaceVisibility: "hidden" },
      back: { opacity: 1 },
      backStyle: { backfaceVisibility: "hidden", transform: "rotateY(180deg) rotateZ(-180deg)" },
      transition: { duration: 1.8, ease: "easeInOut" }
    },
    // 5. Agujero Negro (Blackhole): Absorción completa rotatoria, luego expulsión
    blackhole: {
      container: { rotateY: 0, rotateX: 0 },
      front: { 
        scale: isRevealed ? [1, 0] : 1, 
        rotateZ: isRevealed ? [0, 1080] : 0, 
        opacity: isRevealed ? [1, 0] : 1,
        filter: isRevealed ? ["blur(0px) contrast(100%)", "blur(20px) contrast(300%)"] : "blur(0px) contrast(100%)"
      },
      frontStyle: { backfaceVisibility: "visible", zIndex: 10 },
      back: { 
        scale: isRevealed ? [0, 1.5, 1] : 0, 
        rotateZ: isRevealed ? [-1080, 0] : 0,
        opacity: isRevealed ? [0, 1] : 0
      },
      backStyle: { backfaceVisibility: "visible", transform: "none" },
      transition: { duration: 2, ease: "easeInOut" }
    },
    // 6. Constelación: Formación de estrellas conectadas (Flip diagonal)
    constellation: {
      container: { rotateX: isRevealed ? 180 : 0, rotateY: isRevealed ? 180 : 0 },
      front: { opacity: isRevealed ? 0 : 1, transition: { duration: 0.7 } },
      frontStyle: { backfaceVisibility: "hidden" },
      back: { opacity: 1 },
      backStyle: { backfaceVisibility: "hidden", transform: "rotateX(180deg) rotateY(180deg)" },
      transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const currentAnim = animStyles[animationType] || animStyles.meteor;

  return (
    <div
      className="scrapbook-card break-inside-avoid mb-8 cursor-pointer relative"
      style={{ ...cardStyle, perspective: "1500px" }}
      onMouseEnter={handleMouseEnterCard}
      onMouseLeave={handleMouseLeaveCard}
      onClick={handleClick}
    >
      {/* Brillos flotantes mágicos al hacer Hover */}
      <AnimatePresence>
        {isHovered && !isRevealed && (
          <>
            {/* Brillo 1: Top-Left */}
            <motion.div
              className="absolute text-primary text-sm pointer-events-none drop-shadow-[0_0_8px_rgba(255,219,159,0.8)]"
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.3, 0], x: [-10, -25], y: [-10, -25] }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeOut" }}
              style={{ top: "10%", left: "10%", zIndex: 30 }}
            >
              ✦
            </motion.div>
            {/* Brillo 2: Top-Right */}
            <motion.div
              className="absolute text-primary text-xs pointer-events-none drop-shadow-[0_0_8px_rgba(255,219,159,0.8)]"
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], x: [10, 25], y: [-10, -30] }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.3, ease: "easeOut" }}
              style={{ top: "15%", right: "15%", zIndex: 30 }}
            >
              ★
            </motion.div>
            {/* Brillo 3: Bottom-Left */}
            <motion.div
              className="absolute text-primary text-xs pointer-events-none drop-shadow-[0_0_8px_rgba(255,219,159,0.8)]"
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 0.9, 0], x: [-15, -30], y: [15, 30] }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.8, delay: 0.5, ease: "easeOut" }}
              style={{ bottom: "20%", left: "12%", zIndex: 30 }}
            >
              ✦
            </motion.div>
            {/* Brillo 4: Bottom-Right */}
            <motion.div
              className="absolute text-primary text-sm pointer-events-none drop-shadow-[0_0_8px_rgba(255,219,159,0.8)]"
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0], x: [15, 35], y: [10, 20] }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.5, delay: 0.1, ease: "easeOut" }}
              style={{ bottom: "10%", right: "10%", zIndex: 30 }}
            >
              ★
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={currentAnim.container}
        transition={currentAnim.transition}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* ====== LADO FRONTAL (Oculto) ====== */}
        <motion.div
          animate={currentAnim.front}
          transition={currentAnim.transition}
          className="absolute inset-0 bg-surface-container-lowest border border-outline-variant/30 rounded-lg shadow-2xl flex flex-col items-center justify-center p-6 text-center z-10"
          style={{ ...currentAnim.frontStyle, pointerEvents: isRevealed ? "none" : "auto" }}
        >
          <div className="relative flex items-center justify-center">
            {/* Ícono cósmico central */}
            <motion.div
              animate={
                isRevealed
                  ? { 
                      scale: [1, 2, 0], 
                      opacity: [1, 1, 0],
                      filter: ["drop-shadow(0 0 10px #ffdb9f)", "drop-shadow(0 0 50px #ffdb9f)", "drop-shadow(0 0 0px #ffdb9f)"] 
                    }
                  : { scale: [1, 1.05, 1], filter: ["drop-shadow(0 0 5px #ffdb9f)", "drop-shadow(0 0 15px #ffdb9f)", "drop-shadow(0 0 5px #ffdb9f)"] }
              }
              transition={{ 
                duration: isRevealed ? 0.8 : 3, 
                repeat: isRevealed ? 0 : Infinity, 
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            >
              <Icon 
                name={iconName} 
                className="text-primary text-5xl opacity-90" 
                style={{ fontVariationSettings: "'FILL' 1" }} 
              />
            </motion.div>
            
            {/* Destello energético sutil */}
            <AnimatePresence>
              {isRevealed && (
                <motion.div
                  className="absolute inset-0 bg-primary rounded-full mix-blend-screen"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 0.8, 0], scale: [0, 5, 10] }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              )}
            </AnimatePresence>
          </div>

          <motion.h3 
            animate={{ opacity: isRevealed ? 0 : 1, y: isRevealed ? -10 : 0 }}
            transition={{ duration: 0.4 }}
            className="text-primary font-display text-2xl mt-8 tracking-wider font-semibold px-2"
          >
            {frontTitle}
          </motion.h3>
          <motion.p 
            animate={{ opacity: isRevealed ? 0 : 0.6, y: isRevealed ? 10 : 0 }}
            transition={{ duration: 0.4 }}
            className="text-on-surface-variant text-sm mt-3 leading-relaxed max-w-[200px]"
          >
            Haz clic para descubrir este recuerdo
          </motion.p>
        </motion.div>

        {/* ====== LADO TRASERO (Revelado) ====== */}
        <motion.div
          animate={currentAnim.back}
          transition={currentAnim.transition}
          className="bg-surface-container p-3 rounded-lg shadow-2xl border border-outline-variant/20 relative overflow-hidden"
          style={{ ...currentAnim.backStyle, pointerEvents: isRevealed ? "auto" : "none" }}
        >
          <div className={`relative ${aspectRatio} overflow-hidden rounded-md mb-3`}>
            <div
              className="absolute inset-0 bg-cover bg-center"
              role="img"
              aria-label={imageAlt}
              style={{ backgroundImage: `url('${imageUrl}')` }}
            />
            {/* Flash post-transición estelar */}
            <motion.div
              className="absolute inset-0 bg-white mix-blend-overlay"
              initial={{ opacity: 1 }}
              animate={{ opacity: isRevealed ? [0, 0.5, 0] : 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              style={{ pointerEvents: "none" }}
            />
          </div>
          <p className="font-handwritten text-3xl text-primary px-3 py-1 opacity-90">{title}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

MemoryCard.propTypes = {
  imageUrl: PropTypes.string.isRequired,
  imageAlt: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  aspectRatio: PropTypes.string.isRequired,
  animationType: PropTypes.oneOf(["meteor", "comet", "supernova", "galaxy", "blackhole", "constellation"]),
  frontTitle: PropTypes.string,
  iconName: PropTypes.string
};

export default MemoryCard;
