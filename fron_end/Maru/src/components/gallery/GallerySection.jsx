import MemoryCard from "./MemoryCard";
import GALLERY_DATA from "../../data/GalleryData";

/**
 * Sección "Momentos Estelares" con título decorado y grid masonry.
 * Renderiza las tarjetas dinámicamente desde GalleryData usando .map().
 */
function GallerySection() {
  // Configuración única de temática espacial para cada tarjeta
  const CARD_THEMES = [
    {
      frontTitle: "Una estrella fugaz",
      iconName: "star",
      animationType: "meteor",
    },
    {
      frontTitle: "Para mí eres un cometa",
      iconName: "flare",
      animationType: "comet",
    },
    {
      frontTitle: "Un destello de supernova",
      iconName: "wb_twilight",
      animationType: "supernova",
    },
    {
      frontTitle: "Mi propia galaxia",
      iconName: "public",
      animationType: "galaxy",
    },
    {
      frontTitle: "El centro de mi universo",
      iconName: "blur_on",
      animationType: "blackhole",
    },
    {
      frontTitle: "Nuestra constelación",
      iconName: "scatter_plot",
      animationType: "constellation",
    },
  ];

  return (
    <section id="momentos" className="w-full max-w-6xl px-8 py-16">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-display text-secondary">
          Momentos Estelares
        </h2>
        <div className="h-[1px] flex-grow bg-outline-variant opacity-30" />
      </div>

      <div className="organic-masonry space-y-6">
        {GALLERY_DATA.map((card, index) => {
          const theme = CARD_THEMES[index % CARD_THEMES.length];
          return (
            <MemoryCard
              key={card.id}
              imageUrl={card.imageUrl}
              imageAlt={card.imageAlt}
              title={card.title}
              aspectRatio={card.aspectRatio}
              animationType={theme.animationType}
              frontTitle={theme.frontTitle}
              iconName={theme.iconName}
            />
          );
        })}
      </div>
    </section>
  );
}

export default GallerySection;
