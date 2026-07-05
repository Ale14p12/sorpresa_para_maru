import Icon from "../common/Icon";
import NAVIGATION_DATA from "../../data/NavigationData";

/**
 * Footer con logo celestial, navegación y copyright.
 * Los enlaces se generan dinámicamente desde NavigationData.
 */
function Footer() {
  return (
    <footer className="w-full py-12 px-8 border-t border-outline-variant/10 flex flex-col items-center gap-6">
      <div className="flex items-center gap-4 text-primary opacity-80">
        <Icon name="stars" />
        <span className="font-display text-xl tracking-widest uppercase">
          Portal Celestial
        </span>
        <Icon name="stars" />
      </div>

      <nav className="flex gap-8 text-on-surface-variant font-medium">
        {NAVIGATION_DATA.map((link) => (
          <a
            key={link.id}
            id={link.id}
            href={link.href}
            className="hover:text-primary transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <p className="text-xs text-outline opacity-40">
        © Infinitud 2024 • Hecho de Polvo de Estrellas
      </p>
    </footer>
  );
}

export default Footer;
