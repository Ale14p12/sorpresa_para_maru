import { useEffect } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/common/Icon";
import StarField from "../components/landing/StarField";
import CursorGlow from "../components/landing/CursorGlow";
import { useWarpTransition } from "../hooks/useWarpTransition";

/**
 * Página de bienvenida "Stellar Gifts — Para Maru".
 * Landing con cielo estrellado, meteoros y botón de sorpresa.
 */
function Home() {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.body.style.backgroundColor = "#0b0e14";
    return () => {
      document.body.style.overflow = "";
      document.body.style.backgroundColor = "";
    };
  }, []);

  const warpNavigate = useWarpTransition();

  const handleClick = (e) => {
    e.preventDefault();
    // Iniciar la transición warp
    warpNavigate("/galaxy");
  };

  return (
    <div className="flex items-center justify-center min-h-screen text-on-background selection:bg-primary-container selection:text-on-primary-container relative">
      {/* Background: Stars + Meteors */}
      <StarField />

      {/* Nebula Glows */}
      <div className="nebula-glow top-[-20%] left-[-10%]" />
      <div className="nebula-glow bottom-[-10%] right-[-10%]" />

      {/* Content */}
      <main className="relative z-10 flex flex-col items-center justify-center px-margin-mobile md:px-margin-desktop text-center">
        {/* Floating Decorative Icon */}
        <div className="mb-12 animate-float-gentle">
          <div className="relative inline-block">
            <Icon
              name="auto_awesome"
              className="text-primary text-[48px] drop-shadow-[0_0_15px_rgba(255,187,30,0.6)]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            />
            <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full" />
          </div>
        </div>

        {/* Headline / Welcome Message */}
        <div className="mb-16 space-y-4 max-w-2xl">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary tracking-tight font-bold">
            Una sorpresa estelar
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant italic opacity-80">
            El universo tiene un mensaje especial para ti.
          </p>
        </div>

        {/* Surprise Button */}
        <div
          className="group relative inline-flex items-center justify-center cursor-pointer"
          onClick={handleClick}
        >
          {/* Warp Flash Glow - se intensifica al hacer hover/click */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-primary-container to-primary rounded-full blur opacity-20 group-hover:opacity-100 group-active:scale-110 transition-all duration-500" />
          <button className="relative glass-button bg-surface-container-lowest/40 px-12 py-6 rounded-full flex items-center gap-4 group">
            <span className="font-display text-headline-sm text-primary tracking-wide font-medium">
              Esto es para ti Maru
            </span>
            <Icon
              name="arrow_forward"
              className="text-primary transition-transform duration-500 group-hover:translate-x-2"
            />
          </button>
        </div>

        {/* Bottom Label */}
        <div className="mt-24">
          <span className="font-body text-label-md text-on-surface-variant tracking-[0.3em] uppercase opacity-40 font-semibold">
            Stellar Gifts • 2024
          </span>
        </div>
      </main>

      {/* Cursor Glow Effect */}
      <CursorGlow />
    </div>
  );
}

export default Home;
