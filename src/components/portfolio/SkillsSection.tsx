import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Languages",
    items: ["C", "C++", "Python", "JavaScript", "TypeScript", "Shell", "C#"],
  },
  {
    title: "Web & UI",
    items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "GSAP"],
  },
  {
    title: "Databases & Runtime",
    items: ["Node.js", "Fastify", "Socket.io", "SQLite", "Prisma"],
  },
  {
    title: "DevOps & Infra",
    items: ["Docker", "Docker Compose", "Linux", "Nginx"],
  },
  {
    title: "Game Dev",
    items: ["Unity", "MiniLibX"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Vim", "VS Code", "Figma", "Make", "Copilot"],
  },
  {
    title: "Soft Skills",
    items: ["Rigueur & Détail", "Apprentissage rapide", "Autonomie", "Analyse & Résolution", "Gestion de projet", "Adaptabilité", "Résilience"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-12"
        >
          {"// Tech Stack"}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * ci }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <h3 className="font-mono text-sm uppercase tracking-[3px] text-secondary mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-3">
                {cat.items.map((item) => (
                  <div
                    key={item}
                    className="bg-muted border border-border rounded-md px-4 py-2 font-mono text-sm text-foreground card-hover cursor-default"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
