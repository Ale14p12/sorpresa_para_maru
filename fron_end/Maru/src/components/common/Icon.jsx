import PropTypes from "prop-types";

/**
 * Componente reutilizable para renderizar iconos de Material Symbols.
 * Evita la repetición de la estructura <span class="material-symbols-outlined">.
 */
function Icon({ name, className = "", style = {} }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`.trim()}
      style={style}
    >
      {name}
    </span>
  );
}

Icon.propTypes = {
  /** Nombre del icono de Material Symbols (e.g. "favorite", "star") */
  name: PropTypes.string.isRequired,
  /** Clases CSS adicionales para personalizar el icono */
  className: PropTypes.string,
  /** Estilos inline opcionales (e.g. para rotación dinámica) */
  style: PropTypes.object,
};

export default Icon;
