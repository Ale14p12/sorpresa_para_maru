import WishNote from "./WishNote";
import WISHES_DATA from "../../data/WishesData";

/**
 * Sección "Deseos Infinitos" con grid masonry de notas flotantes.
 */
function WishesSection() {
  return (
    <section id="deseos" className="w-full max-w-6xl px-8 py-24">
      <div className="flex items-center gap-4 mb-14">
        <h2 className="text-3xl font-display text-secondary whitespace-nowrap">
          Deseos Infinitos
        </h2>
        <div className="h-[1px] flex-grow bg-outline-variant opacity-30" />
      </div>

      {/* Grid masonry de 3 columnas */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {WISHES_DATA.map((wish) => (
          <div key={wish.id} className="break-inside-avoid">
            <WishNote
              icon={wish.icon}
              text={wish.text}
              borderColor={wish.borderColor}
              iconColor={wish.iconColor}
              rotation={wish.rotation}
              animationDelay={wish.animationDelay}
              animationDuration={wish.animationDuration}
              isHighlighted={wish.isHighlighted}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default WishesSection;
