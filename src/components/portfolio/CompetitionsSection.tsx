import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, ExternalLink, Gamepad2, Shield } from "lucide-react";

const competitions = [
  {
    name: "Indian Ocean CTF",
    desc: "Capture The Flag cybersecurity competition in the Indian Ocean region. Challenges covering cryptography, reverse engineering, web exploitation, forensics, and more.",
    icon: Shield,
    tags: ["Cybersecurity", "CTF"],
    link: "https://drive.google.com/file/d/18bL264piWE9LU6c0nVrPKaQU4HrZa1aF/view?usp=sharing",
    linkLabel: "View Certificate",
  },
  {
    name: "Game Jam 42",
    desc: "42-hour game jam at 42 Antananarivo where we built a game from scratch using Unity. Designed, developed, and shipped a complete game - Graveyard 02 - in just 42 hours with a team.",
    icon: Gamepad2,
    tags: ["Unity", "Game Dev", "Team"],
    link: "https://eldorado02.itch.io/graveyard-02",
    linkLabel: "Play the Game",
  },
];

const CompetitionsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="competitions" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-10"
        >
          {"// Competitions"}
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {competitions.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.15 * i }}
              className="bg-card border border-border rounded-lg p-6 card-hover group relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="bg-muted border border-border rounded-lg p-3">
                  <c.icon className="text-primary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-foreground text-lg mb-2 flex items-center gap-2">
                    <Trophy className="text-primary" size={18} />
                    {c.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {c.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="bg-muted text-secondary font-mono text-xs px-2 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-mono text-secondary hover:text-primary transition-colors"
                  >
                    <ExternalLink size={14} /> {c.linkLabel}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompetitionsSection;
