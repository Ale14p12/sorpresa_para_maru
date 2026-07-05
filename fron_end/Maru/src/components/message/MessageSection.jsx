import Icon from "../common/Icon";
import MESSAGE_DATA from "../../data/MessageData";

/**
 * Sección "Nuestro Mensaje" con doodles decorativos, texto emocional y firma.
 * Los doodles y párrafos se generan dinámicamente con .map().
 */
function MessageSection() {
  const { title, paragraphs, signature, signatureIcons, decorativeDoodles } =
    MESSAGE_DATA;

  return (
    <section id="mensaje" className="w-full max-w-4xl px-8 py-24 relative overflow-hidden">
      {/* Doodles decorativos */}
      {decorativeDoodles.map((doodle) => (
        <Icon
          key={doodle.id}
          name={doodle.icon}
          className={`star-doodle ${doodle.className}`}
          style={{ transform: `rotate(${doodle.rotation})` }}
        />
      ))}

      <div className="bg-secondary-container/30 backdrop-blur-md p-10 md:p-20 rounded-[3rem] border border-secondary/20 shadow-inner rotate-1">
        <h3 className="text-3xl font-display text-secondary mb-8">{title}</h3>

        <div className="space-y-6 text-xl leading-relaxed text-on-surface">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 text-right">
          <p className="font-handwritten text-5xl text-primary -rotate-3 inline-block">
            {signature}
          </p>
          <div className="mt-4 flex justify-end gap-2 opacity-60">
            {signatureIcons.map((iconName) => (
              <Icon key={iconName} name={iconName} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MessageSection;
