import CosmicBackground from "../components/ui/CosmicBackground";
import Header from "../components/layout/Header";
import GallerySection from "../components/gallery/GallerySection";
import MessageSection from "../components/message/MessageSection";
import WishesSection from "../components/wishes/WishesSection";
import Footer from "../components/layout/Footer";

/**
 * Página del portal cósmico "Nuestra Galaxia Personal".
 * Compone todas las secciones con fondos animados.
 */
function HomePage() {
  return (
    <>
      <CosmicBackground />

      <div className="relative z-10 flex flex-col items-center">
        <Header />
        <GallerySection />
        <MessageSection />
        <WishesSection />
        <Footer />
      </div>
    </>
  );
}

export default HomePage;
