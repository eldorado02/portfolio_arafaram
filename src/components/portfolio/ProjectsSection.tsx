import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useLayoutEffect, useCallback } from "react";
import { Check, Clock, X, Info, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project42 {
  key: string;
  name: string;
  desc: string;
  tags: string[];
  done: boolean;
  details: string;
}

interface PersonalProject {
  key: string;
  name: string;
  desc: string;
  tags: string[];
  featured?: boolean;
  link?: string;
}

// Métadonnées des projets 42 (les textes viennent des traductions)
const projects42Keys = [
  { key: "libft", tags: ["C", "Memory Management", "Data Structures"], done: true },
  { key: "ftPrintf", tags: ["C", "Variadic Functions", "Problem Solving"], done: true },
  { key: "born2beRoot", tags: ["Linux", "Shell", "Security", "Virtualization"], done: true },
  { key: "pushSwap", tags: ["C", "Algorithms", "Complexity", "Problem Solving"], done: true },
  { key: "pipex", tags: ["C", "UNIX", "Processes", "Problem Solving"], done: true },
  { key: "soLong", tags: ["C", "Graphics", "Problem Solving"], done: true },
  { key: "minishell", tags: ["C", "Shell", "Parsing", "Problem Solving"], done: true },
  { key: "philosophers", tags: ["C", "Threads", "Concurrency", "Problem Solving"], done: true },
  { key: "netPractice", tags: ["Networking", "TCP/IP", "Problem Solving"], done: true },
  { key: "cub3D", tags: ["C", "Graphics", "Math", "Problem Solving"], done: true },
  { key: "cppModules", tags: ["C++", "OOP", "STL", "Templates", "Generic Programming"], done: true },
  { key: "ftIrc", tags: ["C++", "Networking", "Sockets", "Problem Solving"], done: true },
  { key: "webserv", tags: ["C++", "Networking", "HTTP", "Problem Solving"], done: true },
  { key: "miniRT", tags: ["C", "Graphics", "Math", "Problem Solving"], done: true },
  { key: "ftTranscendence", tags: ["TypeScript", "React", "Fastify", "Socket.io", "Docker", "SQLite", "Prisma"], done: true },
];

const personalProjectsKeys = [
  {
    key: "portfolio",
    tags: ["React", "Tailwind", "Framer Motion", "TypeScript"],
    featured: true,
    link: "https://github.com/eldorado02/portfolio_arafaram",
  },
];

/* ── Modal ── */
const ProjectModal = ({
  project,
  onClose,
  t,
}: {
  project: Project42;
  onClose: () => void;
  t: (key: string) => string;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ type: "spring", duration: 0.5 }}
      onClick={(e) => e.stopPropagation()}
      className="bg-card border border-border rounded-xl w-full max-w-lg max-h-[80vh] overflow-y-auto relative"
    >
      {/* Terminal header */}
      <div className="sticky top-0 flex items-center gap-2 px-5 py-3 bg-muted border-b border-border rounded-t-xl">
        <span className="w-3 h-3 rounded-full bg-destructive" />
        <span className="w-3 h-3 rounded-full bg-primary" />
        <span className="w-3 h-3 rounded-full bg-secondary" />
        <span className="ml-2 font-mono text-xs text-muted-foreground flex-1">
          {project.name.toLowerCase().replace(/\s+/g, "_")}.md
        </span>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-6">
        <h3 className="font-mono font-bold text-primary text-xl mb-1">
          {project.name}
        </h3>
        <p className="text-secondary font-mono text-sm mb-4">{project.desc}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="bg-muted text-secondary font-mono text-xs px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-5">
          {project.done ? (
            <span className="flex items-center gap-1.5 font-mono text-xs text-accent">
              <Check size={14} /> {t("projects.validated")}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 font-mono text-xs text-primary">
              <Clock size={14} /> {t("projects.inProgress")}
            </span>
          )}
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-foreground text-sm leading-relaxed">
            {project.details}
          </p>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

/* ── Project Card with 3D Tilt ── */
const ProjectCard = ({
  name,
  desc,
  tags,
  status,
  featured,
  onClick,
  link,
  t,
}: {
  name: string;
  desc: string;
  tags: string[];
  status?: "done" | "in-progress";
  featured?: boolean;
  onClick?: () => void;
  link?: string;
  t: (key: string) => string;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      boxShadow: "0 20px 40px rgba(0, 255, 136, 0.15)",
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      boxShadow: "none",
      duration: 0.5,
      ease: "power2.out",
    });
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`bg-card border border-border rounded-lg p-5 relative group transition-colors duration-300 hover:border-primary/50 ${onClick ? "cursor-pointer" : ""}`}
      style={{ transformStyle: "preserve-3d" }}
    >
    {featured && (
      <span className="absolute top-3 right-3 bg-primary text-primary-foreground font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">
        {t("projects.featured")}
      </span>
    )}
    <h3 className="font-mono font-bold text-primary text-lg mb-2">{name}</h3>
    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{desc}</p>
    <div className="flex flex-wrap gap-2 mb-4">
      {tags.map((tag) => (
        <span
          key={tag}
          className="bg-muted text-secondary font-mono text-xs px-2 py-1 rounded"
        >
          {tag}
        </span>
      ))}
    </div>
    <div className="flex items-center justify-between">
      {onClick && (
        <button className="flex items-center gap-1.5 text-sm font-mono text-muted-foreground hover:text-primary transition-colors">
          <Info size={14} /> {t("projects.details")}
        </button>
      )}
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 text-sm font-mono text-secondary hover:text-primary transition-colors"
        >
          <ExternalLink size={14} /> {t("projects.view")}
        </a>
      )}
      {status && (
        <span
          className={`flex items-center gap-1 font-mono text-xs ${status === "done" ? "text-accent" : "text-primary"} ml-auto`}
        >
          {status === "done" ? <Check size={12} /> : <Clock size={12} />}
          {status === "done" ? t("projects.validated") : t("projects.inProgress")}
        </span>
      )}
    </div>
    </div>
  );
};

/* ── Section ── */
const ProjectsSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project42 | null>(null);

  // Construire les projets 42 avec les traductions
  const projects42: Project42[] = projects42Keys.map((p) => ({
    key: p.key,
    name: t(`projects.42.${p.key}.name`),
    desc: t(`projects.42.${p.key}.desc`),
    details: t(`projects.42.${p.key}.details`),
    tags: p.tags,
    done: p.done,
  }));

  // Construire les projets personnels avec les traductions
  const personalProjects: PersonalProject[] = personalProjectsKeys.map((p) => ({
    key: p.key,
    name: t(`projects.personal.${p.key}.name`),
    desc: t(`projects.personal.${p.key}.desc`),
    tags: p.tags,
    featured: p.featured,
    link: p.link,
  }));

  return (
    <div ref={ref}>
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            t={t}
          />
        )}
      </AnimatePresence>

      {/* 42 Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-4"
          >
            {t("projects.42Title")}
          </motion.h2>
          <p className="text-muted-foreground font-mono text-sm mb-10">
            {t("projects.42Subtitle")}{" "}
            <a href="https://42antananarivo.mg/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors underline">42antananarivo.mg</a>
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects42.map((p, i) => (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 * i }}
              >
                <ProjectCard
                  name={p.name}
                  desc={p.desc}
                  tags={p.tags}
                  status={p.done ? "done" : "in-progress"}
                  onClick={() => setSelectedProject(p)}
                  t={t}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Projects */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-10"
          >
            {t("projects.personalTitle")}
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {personalProjects.map((p, i) => (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * i }}
              >
                <ProjectCard
                  name={p.name}
                  desc={p.desc}
                  tags={p.tags}
                  featured={p.featured}
                  link={p.link}
                  t={t}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsSection;
