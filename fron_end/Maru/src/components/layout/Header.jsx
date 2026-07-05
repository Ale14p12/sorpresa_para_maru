import Icon from "../common/Icon";
import { useWarpTransition } from "../../hooks/useWarpTransition";

/**
 * Header informal con título principal y botón de acción.
 * Contiene el nombre del portal y subtítulo handwritten.
 */
function Header() {
  const warpNavigate = useWarpTransition();

  const handleBack = (e) => {
    e.preventDefault();
    warpNavigate("/");
  };

  return (
    <header className="w-full max-w-6xl px-8 py-12 flex flex-col gap-6">
      {/* Botón de volver */}
      <div className="self-start">
        <button
          onClick={handleBack}
          className="group flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors duration-300 font-label-md uppercase tracking-widest text-sm"
        >
          <Icon name="arrow_back" className="transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Volver</span>
        </button>
      </div>

      <div className="mt-4">
        <p className="text-on-surface-variant text-2xl md:text-3xl italic font-handwritten">
          Un rincón etéreo para nuestros recuerdos...
        </p>
      </div>
    </header>
  );
}

export default Header;
