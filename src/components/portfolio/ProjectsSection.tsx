import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Clock, X, Info, ExternalLink } from "lucide-react";

interface Project42 {
  name: string;
  desc: string;
  tags: string[];
  done: boolean;
  details: string;
}

const projects42: Project42[] = [
  {
    name: "Libft",
    desc: "Custom C standard library implementation",
    tags: ["C", "Memory Management", "Data Structures"],
    done: true,
    details:
      "Libft is the very first project at École 42 Antananarivo. The goal is to recode a set of standard C library functions (libc), as well as additional utility functions used throughout the entire 42 curriculum. This project builds a strong foundation in C programming: dynamic memory allocation (malloc, free), string manipulation, linked list operations, and understanding how low-level functions work under the hood. It involves careful handling of edge cases, null pointers, buffer overflows, and Makefile compilation. Every subsequent C project at 42 relies on this custom library, making it the cornerstone of the curriculum.",
  },
  {
    name: "ft_printf",
    desc: "Recoding printf from scratch",
    tags: ["C", "Variadic Functions", "Problem Solving"],
    done: true,
    details:
      "ft_printf is a faithful reimplementation of the standard C printf function. It handles variadic arguments (va_list, va_start, va_arg, va_end), multiple format specifiers (%s, %d, %x, %p, %u, %c, %%), flags, width, and precision management. The project deepens understanding of variadic functions, type casting, hexadecimal/octal conversion, pointer formatting, and formatted output with edge case handling. The resulting function is integrated into Libft and reused as the primary output function in all future C projects.",
  },
  {
    name: "Born2beRoot",
    desc: "System administration with virtual machines",
    tags: ["Linux", "Shell", "Security", "Virtualization"],
    done: true,
    details:
      "Born2beRoot introduces system administration by setting up a Debian virtual machine with strict security rules. It covers disk partitioning with LVM and encrypted partitions, configuring sudo policies with fine-grained access control, setting up a firewall (UFW), SSH hardening on a custom port, strong password policies with PAM, and writing a comprehensive monitoring script in bash using cron. The project also covers user and group management, AppArmor/SELinux configuration, and service management with systemd. It teaches the fundamentals of Linux server hardening and enterprise-level security best practices.",
  },
  {
    name: "push_swap",
    desc: "Sorting algorithm with two stacks",
    tags: ["C", "Algorithms", "Complexity", "Problem Solving"],
    done: true,
    details:
      "push_swap challenges you to sort a stack of integers using only two stacks and a limited set of operations (sa, sb, ss, pa, pb, ra, rb, rr, rra, rrb, rrr) with the fewest moves possible. It requires deep understanding of sorting algorithms (merge sort, radix sort, chunk-based sorting), Big O complexity analysis, and optimization strategies. The project is strictly evaluated on the number of operations: for 100 numbers you need under 700 moves, and for 500 numbers under 5500 moves. It teaches algorithmic thinking, time/space complexity tradeoffs, edge case handling, and performance benchmarking — a true exercise in problem solving and computational thinking.",
  },
  {
    name: "Pipex",
    desc: "UNIX pipe mechanism recreation",
    tags: ["C", "UNIX", "Processes", "Problem Solving"],
    done: true,
    details:
      "Pipex recreates the behavior of shell pipe commands (e.g., < infile cmd1 | cmd2 > outfile). It involves process creation with fork(), pipe management with pipe(), file descriptor redirection with dup2(), PATH resolution, and executing commands with execve(). The bonus version handles multiple pipes (cmd1 | cmd2 | cmd3 | ... | cmdN) and here_doc functionality. This project provides deep understanding of UNIX inter-process communication, file descriptor management, error handling in multi-process environments, and how the shell orchestrates command pipelines internally.",
  },
  {
    name: "So_long",
    desc: "2D game using MiniLibX",
    tags: ["C", "Graphics", "Problem Solving"],
    done: true,
    details:
      "So_long is a 2D tile-based game built with the MiniLibX graphics library. The player must collect all collectibles on the map and reach the exit through the shortest valid path. It involves parsing .ber map files with strict validation (rectangular, walled, valid path using flood-fill/BFS algorithm), handling keyboard events and hooks, rendering XPM sprites with layered drawing, move counting, and implementing game state logic. This project introduces graphical programming, event-driven architecture, pathfinding algorithms for map validation, and memory management in a graphical context.",
  },
  {
    name: "Minishell",
    desc: "Building a mini bash shell",
    tags: ["C", "Shell", "Parsing", "Problem Solving"],
    done: true,
    details:
      "Minishell is one of the most challenging projects at 42 — building a fully functional shell similar to bash. It implements a complete lexer and parser (tokenization, AST construction), environment variable expansion with $? exit status, quote handling (single and double), all redirections (<, >, <<, >>), pipes with multiple commands, signal handling (ctrl-C, ctrl-D, ctrl-\\) with different behaviors in interactive/non-interactive mode, and built-in commands (echo -n, cd, pwd, export, unset, env, exit). The project requires rigorous memory management to avoid leaks, proper process exit status propagation, and handling of complex edge cases. This team project develops advanced skills in parsing theory, process management, inter-process communication, and understanding how a real shell operates at a deep level.",
  },
  {
    name: "Philosophers",
    desc: "Threading & mutex with dining philosophers",
    tags: ["C", "Threads", "Concurrency", "Problem Solving"],
    done: true,
    details:
      "Philosophers simulates the classic Dining Philosophers problem using POSIX threads (pthread) and mutexes. Each philosopher runs as a separate thread and must eat, think, and sleep without starving — and without causing data races or deadlocks. The implementation requires precise timing with usleep and gettimeofday, mutex-protected shared resources (forks), death detection without race conditions, and an optional bonus using semaphores and processes instead of threads/mutexes. This project teaches concurrent programming, thread synchronization, mutex/semaphore management, race condition and deadlock prevention, and precise microsecond-level timing — essential skills for understanding multi-threaded and parallel applications.",
  },
  {
    name: "NetPractice",
    desc: "Networking & IP subnetting exercises",
    tags: ["Networking", "TCP/IP", "Problem Solving"],
    done: true,
    details:
      "NetPractice is a practical networking exercise that teaches TCP/IP addressing, subnet masks (CIDR notation), routing tables, NAT, and network topology configuration. You solve 10 levels of increasingly complex network setups — configuring IP addresses, subnet masks, default gateways, and routing rules to make devices across different subnets and networks communicate correctly. It covers concepts like network/broadcast addresses, private vs. public IP ranges, and multi-hop routing. This project builds a strong foundation in networking concepts and problem-solving skills essential for any software developer working with distributed systems or infrastructure.",
  },
  {
    name: "cub3D",
    desc: "Raycasting 3D engine inspired by Wolfenstein",
    tags: ["C", "Graphics", "Math", "Problem Solving"],
    done: true,
    details:
      "cub3D is a raycasting engine inspired by the legendary Wolfenstein 3D. Using the MiniLibX library and the DDA (Digital Differential Analyzer) algorithm, it renders a 3D maze from a 2D map in real-time. It implements textured walls with XPM textures mapped via raycasting, configurable floor/ceiling colors, player movement with smooth rotation, collision detection, and .cub map file parsing with strict validation. The project involves heavy use of trigonometry (sin, cos, tan), vector mathematics, ray-wall intersection computation, and fish-eye distortion correction. It teaches 3D rendering mathematics, real-time graphics programming, and performance optimization for frame-by-frame rendering.",
  },
  {
    name: "CPP Modules",
    desc: "Object-oriented programming in C++",
    tags: ["C++", "OOP", "STL", "Templates", "Generic Programming"],
    done: true,
    details:
      "CPP Modules consist of 10 modules (CPP00 to CPP09) that progressively teach C++ and object-oriented programming in depth. Topics covered include: classes and encapsulation, constructors/destructors and the Orthodox Canonical Form, inheritance (single, multiple, diamond problem with virtual inheritance), polymorphism (virtual functions, abstract classes, interfaces), operator overloading, exception handling with try/catch, type casting (static_cast, dynamic_cast, reinterpret_cast, const_cast), function and class templates, generic programming patterns, and extensive use of STL containers (vector, list, map, set, stack, deque) with iterators and algorithms. The final modules focus on advanced template metaprogramming, container adapters, and algorithm complexity analysis. This comprehensive series transitions students from C to modern C++ software development practices.",
  },
  {
    name: "ft_irc",
    desc: "IRC server implementation in C++",
    tags: ["C++", "Networking", "Sockets", "Problem Solving"],
    done: true,
    details:
      "ft_irc is a fully functional IRC (Internet Relay Chat) server written in C++98, compatible with real IRC clients (irssi, WeeChat, HexChat). It handles multiple simultaneous client connections using non-blocking I/O with poll(), implements the IRC protocol with commands (JOIN, PART, PRIVMSG, NOTICE, KICK, INVITE, TOPIC, MODE, NICK, USER, QUIT, PASS), channel management with modes (+i, +t, +k, +o, +l), operator privileges, and proper client authentication. The server handles partial message buffering (TCP stream fragmentation), CRLF-terminated messages, and graceful disconnection. This team project develops advanced skills in network programming, protocol implementation, state machine design, and handling concurrent connections in a real-world server application.",
  },
  {
    name: "Webserv",
    desc: "HTTP server written in C++",
    tags: ["C++", "Networking", "HTTP", "Problem Solving"],
    done: true,
    details:
      "Webserv is a fully functional HTTP/1.1 server written in C++98, designed to behave similarly to Nginx. It handles thousands of simultaneous connections using non-blocking I/O with poll/epoll, supports GET, POST, and DELETE methods, serves static files with MIME type detection, handles CGI execution (PHP, Python) with environment variable passing, multipart/form-data file uploads, chunked transfer encoding, custom error pages, directory listing (autoindex), and virtual server configuration with multiple server blocks (server_name, listen, root, index, location blocks with redirections). The configuration file parser supports nested directives similar to Nginx. This project provides deep understanding of the HTTP protocol (headers, status codes, content negotiation), socket programming, event-driven architecture, and how production web servers work under the hood — a true problem-solving challenge.",
  },
  {
    name: "miniRT",
    desc: "Raytracing engine in C",
    tags: ["C", "Graphics", "Math", "Problem Solving"],
    done: true,
    details:
      "miniRT is a raytracing engine built from scratch in C using the MiniLibX library. It renders photorealistic 3D scenes with multiple geometric primitives (spheres, planes, cylinders, cones) by casting rays from a virtual camera through each pixel. The engine implements the Phong reflection model with ambient, diffuse, and specular lighting components, supports multiple point lights with shadows (shadow rays), and handles ray-object intersection using quadratic equations and linear algebra. The project covers .rt scene file parsing, vector mathematics (dot product, cross product, normalization), camera orientation with view matrices, color blending with RGB clamping, and multi-object scene composition. It teaches the fundamentals of computer graphics, 3D rendering mathematics, and computational geometry — requiring strong problem-solving and mathematical reasoning.",
  },
  {
    name: "ft_transcendence",
    desc: "Full-stack multiplayer Pong web app",
    tags: ["TypeScript", "React", "Fastify", "Socket.io", "Docker Compose", "SQLite", "Prisma"],
    done: true,
    details:
      "ft_transcendence is the final and most ambitious project of the 42 common core — a full-stack web application featuring a real-time multiplayer Pong game with matchmaking. It includes OAuth2 user authentication (42 API), JWT token management, two-factor authentication (2FA), a real-time chat system with channels and direct messages, a friend system with online status tracking, match history with statistics and leaderboards, and a physics-based game engine with server-authoritative state using Socket.io for WebSocket communication. The backend is built with Fastify (Node.js) connected to a SQLite database via Prisma ORM, while the frontend uses React with TypeScript. The entire application is containerized and orchestrated with Docker Compose (frontend, backend, database, reverse proxy). This capstone project integrates everything learned throughout the curriculum — networking, security, databases, real-time systems, and software architecture.",
  },
];

const personalProjects = [
  {
    name: "Portfolio v2",
    desc: "This portfolio website — dark hacker aesthetic built with React, Tailwind and Framer Motion.",
    tags: ["React", "Tailwind", "Framer Motion", "TypeScript"],
    featured: true,
    link: "https://github.com/eldorado02/portfolio_arafaram",
  },
];

/* ── Modal ── */
const ProjectModal = ({
  project,
  onClose,
}: {
  project: Project42;
  onClose: () => void;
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
          {project.tags.map((t) => (
            <span
              key={t}
              className="bg-muted text-secondary font-mono text-xs px-2 py-1 rounded"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-5">
          {project.done ? (
            <span className="flex items-center gap-1.5 font-mono text-xs text-accent">
              <Check size={14} /> Validated
            </span>
          ) : (
            <span className="flex items-center gap-1.5 font-mono text-xs text-primary">
              <Clock size={14} /> In Progress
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

/* ── Project Card ── */
const ProjectCard = ({
  name,
  desc,
  tags,
  status,
  featured,
  onClick,
  link,
}: {
  name: string;
  desc: string;
  tags: string[];
  status?: "done" | "in-progress";
  featured?: boolean;
  onClick?: () => void;
  link?: string;
}) => (
  <div
    onClick={onClick}
    className={`bg-card border border-border rounded-lg p-5 card-hover relative group ${onClick ? "cursor-pointer" : ""}`}
  >
    {featured && (
      <span className="absolute top-3 right-3 bg-primary text-primary-foreground font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">
        Featured
      </span>
    )}
    <h3 className="font-mono font-bold text-primary text-lg mb-2">{name}</h3>
    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{desc}</p>
    <div className="flex flex-wrap gap-2 mb-4">
      {tags.map((t) => (
        <span
          key={t}
          className="bg-muted text-secondary font-mono text-xs px-2 py-1 rounded"
        >
          {t}
        </span>
      ))}
    </div>
    <div className="flex items-center justify-between">
      {onClick && (
        <button className="flex items-center gap-1.5 text-sm font-mono text-muted-foreground hover:text-primary transition-colors">
          <Info size={14} /> Details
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
          <ExternalLink size={14} /> View
        </a>
      )}
      {status && (
        <span
          className={`flex items-center gap-1 font-mono text-xs ${status === "done" ? "text-accent" : "text-primary"} ml-auto`}
        >
          {status === "done" ? <Check size={12} /> : <Clock size={12} />}
          {status === "done" ? "Validated" : "In Progress"}
        </span>
      )}
    </div>
  </div>
);

/* ── Section ── */
const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project42 | null>(null);

  return (
    <div ref={ref}>
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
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
            {"// Ecole 42 Antananarivo — Projects"}
          </motion.h2>
          <p className="text-muted-foreground font-mono text-sm mb-10">
            Click on a project to learn more —{" "}
            <a href="https://42antananarivo.mg/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors underline">42antananarivo.mg</a>
          </p>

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
                  onClick={() => setSelectedProject(p)}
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
                <ProjectCard
                  name={p.name}
                  desc={p.desc}
                  tags={p.tags}
                  featured={p.featured}
                  link={p.link}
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
