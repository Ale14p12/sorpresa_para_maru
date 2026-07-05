import PropTypes from "prop-types";
import useCardInteraction from "../../hooks/useCardInteraction";

/**
 * Tarjeta individual del scrapbook cósmico.
 * Maneja la interacción de hover (rotación aleatoria + escala) mediante hook.
 */
function GalleryCard({ imageUrl, imageAlt, title, aspectRatio }) {
  const { cardStyle, handleMouseEnter, handleMouseLeave } =
    useCardInteraction();

  return (
    <div
      className="scrapbook-card break-inside-avoid mb-8 bg-surface-container p-3 rounded-lg shadow-2xl border border-outline-variant/20"
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`relative ${aspectRatio} overflow-hidden rounded-md mb-3`}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label={imageAlt}
          style={{ backgroundImage: `url('${imageUrl}')` }}
        />
      </div>
      <p className="font-handwritten text-2xl text-primary px-2">{title}</p>
    </div>
  );
}

GalleryCard.propTypes = {
  /** URL de la imagen de fondo */
  imageUrl: PropTypes.string.isRequired,
  /** Texto alternativo descriptivo de la imagen */
  imageAlt: PropTypes.string.isRequired,
  /** Título del momento estelar */
  title: PropTypes.string.isRequired,
  /** Clase de aspect ratio de Tailwind (e.g. "aspect-square", "aspect-[3/4]") */
  aspectRatio: PropTypes.string.isRequired,
};

export default GalleryCard;
