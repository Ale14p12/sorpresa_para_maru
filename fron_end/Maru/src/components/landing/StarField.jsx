import { useMemo, useEffect, useRef } from "react";

/**
 * Campo de estrellas animado con lluvia de meteoros.
 * Genera 150 estrellas con parpadeo y dispara meteoros aleatoriamente.
 */
function StarField() {
  const containerRef = useRef(null);

  const stars = useMemo(
    () =>
      Array.from({ length: 150 }, (_, i) => ({
        id: i,
        size: Math.random() * 2 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 3 + 2,
      })),
    []
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const meteor = document.createElement("div");
        meteor.className = "meteor";
        meteor.style.left = `${Math.random() * window.innerWidth + 200}px`;
        meteor.style.top = `${Math.random() * (window.innerHeight / 2)}px`;
        meteor.style.width = `${Math.random() * 150 + 50}px`;
        meteor.style.animation = `shoot ${Math.random() + 1}s linear forwards`;
        container.appendChild(meteor);
        meteor.addEventListener("animationend", () => meteor.remove());
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="stars-container overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.left}%`,
            top: `${star.top}%`,
            "--duration": `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export default StarField;
