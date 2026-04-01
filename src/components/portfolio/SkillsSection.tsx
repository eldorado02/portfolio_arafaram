import { motion, useInView } from "framer-motion";
import { useRef, useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SkillsSection = () => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const skillsGridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const categories = [
    {
      title: t("skills.categories.languages"),
      items: ["C", "C++", "Python", "JavaScript", "TypeScript", "Shell"],
    },
    {
      title: t("skills.categories.webUI"),
      items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "GSAP"],
    },
    {
      title: t("skills.categories.databasesRuntime"),
      items: ["Node.js", "Fastify", "Socket.io", "SQLite", "Prisma"],
    },
    {
      title: t("skills.categories.devopsInfra"),
      items: ["Docker", "Docker Compose", "Linux", "Nginx", "GitHub Actions", "GitLab CI"],
    },
    {
      title: t("skills.categories.gameDev"),
      items: ["Unity", "MiniLibX", "Godot"],
    },
    {
      title: t("skills.categories.dataML"),
      items: ["pandas", "numpy", "matplotlib", "seaborn", "scikit-learn", "Power BI"],
    },
    {
      title: t("skills.categories.tools"),
      items: ["Git", "GitHub", "Vim", "VS Code", "Figma", "Make", "Copilot"],
    },
    {
      title: t("skills.categories.softSkills"),
      items: [
        t("skills.softSkills.attention"),
        t("skills.softSkills.fastLearner"),
        t("skills.softSkills.autonomy"),
        t("skills.softSkills.analysis"),
        t("skills.softSkills.projectMgmt"),
        t("skills.softSkills.adaptability"),
        t("skills.softSkills.resilience"),
      ],
    },
  ];

  // GSAP stagger animation for skill badges
  useLayoutEffect(() => {
    if (!skillsGridRef.current) return;

    const badges = skillsGridRef.current.querySelectorAll(".skill-badge");

    const ctx = gsap.context(() => {
      gsap.from(badges, {
        scale: 0.8,
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.02,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: skillsGridRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Glow effect on hover for each badge
      badges.forEach((badge) => {
        const el = badge as HTMLElement;
        el.addEventListener("mouseenter", () => {
          gsap.to(el, {
            boxShadow: "0 0 20px rgba(0, 255, 136, 0.4), 0 0 40px rgba(0, 255, 136, 0.2)",
            scale: 1.05,
            y: -2,
            duration: 0.3,
            ease: "power2.out",
          });
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, {
            boxShadow: "none",
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    });

    return () => ctx.revert();
  }, [inView]);

  return (
    <section id="skills" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-12"
        >
          {t("skills.title")}
        </motion.h2>

        <div ref={skillsGridRef} className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * ci }}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors duration-300"
            >
              <h3 className="font-mono text-sm uppercase tracking-[3px] text-secondary mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-3">
                {cat.items.map((item) => (
                  <div
                    key={item}
                    className="skill-badge bg-muted border border-border rounded-md px-4 py-2 font-mono text-sm text-foreground cursor-default transition-all duration-200"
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
