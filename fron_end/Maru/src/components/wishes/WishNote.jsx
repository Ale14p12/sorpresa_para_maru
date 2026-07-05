import PropTypes from "prop-types";
import Icon from "../common/Icon";

/**
 * Nota flotante individual con animación configurable.
 */
function WishNote({ icon, text, borderColor, iconColor, rotation, animationDelay, animationDuration, isHighlighted }) {
  const baseClasses = isHighlighted
    ? "bg-primary/10 backdrop-blur-md shadow-[0_0_30px_rgba(255,219,159,0.25)]"
    : "bg-surface-container-high/60 backdrop-blur-sm shadow-lg";

  return (
    <div
      className={`floating-note ${baseClasses} p-6 rounded-2xl border ${borderColor} h-full`}
      style={{ "--rot": rotation, animationDelay, ...(animationDuration && { animationDuration }) }}
    >
      <Icon name={icon} className={`${iconColor} mb-3 text-2xl`} style={{ fontVariationSettings: "'FILL' 1" }} />
      <p className={`${isHighlighted ? "text-xl font-bold text-primary" : "text-lg"} font-handwritten leading-relaxed`}>
        {text}
      </p>
    </div>
  );
}

WishNote.propTypes = {
  icon: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  borderColor: PropTypes.string.isRequired,
  iconColor: PropTypes.string.isRequired,
  rotation: PropTypes.string.isRequired,
  animationDelay: PropTypes.string.isRequired,
  animationDuration: PropTypes.string,
  isHighlighted: PropTypes.bool.isRequired,
};

export default WishNote;
