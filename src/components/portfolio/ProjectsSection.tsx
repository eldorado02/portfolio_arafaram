import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Check, Clock } from "lucide-react";

const projects42 = [
  { name: "Libft", desc: "Custom C standard library implementation", tags: ["C"], done: true },
  { name: "ft_printf", desc: "Recoding printf from scratch", tags: ["C"], done: true },
  { name: "Born2beRoot", desc: "System administration with virtual machines", tags: ["Linux", "Shell"], done: true },
  { name: "push_swap", desc: "Sorting algorithm with two stacks", tags: ["C", "Algorithms"], done: true },
  { name: "Pipex", desc: "UNIX pipe mechanism recreation", tags: ["C", "Shell"], done: true },
  { name: "So_long", desc: "2D game using MiniLibX", tags: ["C", "Graphics"], done: true },
  { name: "Minishell", desc: "Building a mini bash shell", tags: ["C", "Shell"], done: true },
  { name: "Philosophers", desc: "Threading & mutex with dining philosophers", tags: ["C", "Threads"], done: true },
  { name: "NetPractice", desc: "Networking & IP subnetting exercises", tags: ["Networking"], done: true },
  { name: "cub3D", desc: "Raycasting 3D engine inspired by Wolfenstein", tags: ["C", "Graphics"], done: true },
  { name: "CPP Modules", desc: "Object-oriented programming in C++", tags: ["C++", "OOP"], done: true },
  { name: "ft_irc", desc: "IRC server implementation in C++", tags: ["C++", "Networking"], done: true },
  { name: "ft_transcendence", desc: "Full-stack multiplayer Pong web app", tags: ["TypeScript", "React", "Docker"], done: false },
];

const personalProjects = [
  { name: "Portfolio v2", desc: "This portfolio website — dark hacker aesthetic", tags: ["React", "Tailwind", "Framer Motion"], featured: true },
  { name: "CLI Task Manager", desc: "Terminal-based productivity tool with Rust", tags: ["Rust", "CLI"], featured: false },
  { name: "Code Visualizer", desc: "Interactive algorithm visualization platform", tags: ["React", "TypeScript", "Canvas"], featured: true },
];

const ProjectCard = ({
  name, desc, tags, status, featured,
}: {
  name: string; desc: string; tags: string[]; status?: "done" | "in-progress"; featured?: boolean;
}) => (
  <div className="bg-card border border-border rounded-lg p-5 card-hover relative group">
    {featured && (
      <span className="absolute top-3 right-3 bg-primary text-primary-foreground font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">
        Featured
      </span>
    )}
    <h3 className="font-mono font-bold text-primary text-lg mb-2">{name}</h3>
    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{desc}</p>
    <div className="flex flex-wrap gap-2 mb-4">
      {tags.map((t) => (
        <span key={t} className="bg-muted text-secondary font-mono text-xs px-2 py-1 rounded">
          {t}
        </span>
      ))}
    </div>
    <div className="flex items-center justify-between">
      <button className="flex items-center gap-1.5 text-sm font-mono text-muted-foreground hover:text-primary transition-colors">
        <ExternalLink size={14} /> GitHub
      </button>
      {status && (
        <span className={`flex items-center gap-1 font-mono text-xs ${status === "done" ? "text-accent" : "text-primary"}`}>
          {status === "done" ? <Check size={12} /> : <Clock size={12} />}
          {status === "done" ? "Validated" : "In Progress"}
        </span>
      )}
    </div>
  </div>
);

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref}>
      {/* 42 Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-4"
          >
            {"// École 42 — Projects"}
          </motion.h2>
          <p className="text-muted-foreground font-mono text-sm mb-10">A journey through the 42 curriculum</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects42.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 * i }}
              >
                <ProjectCard
                  name={p.name}
                  desc={p.desc}
                  tags={p.tags}
                  status={p.done ? "done" : "in-progress"}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Projects */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-10"
          >
            {"// Personal Projects"}
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {personalProjects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * i }}
              >
                <ProjectCard name={p.name} desc={p.desc} tags={p.tags} featured={p.featured} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsSection;
