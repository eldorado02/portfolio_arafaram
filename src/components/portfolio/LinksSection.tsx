import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Mail, Twitter, Gamepad2, ExternalLink } from "lucide-react";

const links = [
  { icon: Github, label: "GitHub", href: "https://github.com/", color: "hover:text-foreground" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/", color: "hover:text-[hsl(210,80%,55%)]" },
  { icon: Gamepad2, label: "CodinGame", href: "https://www.codingame.com/", color: "hover:text-primary" },
  { icon: Twitter, label: "Twitter / X", href: "https://twitter.com/", color: "hover:text-foreground" },
  { icon: Mail, label: "Email", href: "mailto:your@email.com", color: "hover:text-destructive" },
];

const LinksSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="links" className="py-24 px-6 border-t border-border">
      <div ref={ref} className="max-w-[800px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-10"
        >
          {"// Links"}
        </motion.h2>

        <div className="grid gap-3">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className={`flex items-center gap-4 bg-card border border-border rounded-lg px-6 py-4 card-hover group text-muted-foreground ${link.color} transition-colors`}
            >
              <link.icon size={22} />
              <span className="font-mono text-sm flex-1">{link.label}</span>
              <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LinksSection;
