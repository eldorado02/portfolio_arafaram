import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "42 Projects", value: "15+" },
  { label: "Certifications", value: "12" },
  { label: "Technologies", value: "20+" },
  { label: "Years Coding", value: "3+" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-12"
        >
          {"// About Me"}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-foreground leading-relaxed mb-4">
              I'm a passionate <span className="text-primary font-mono font-semibold">Junior Software Developer</span> and student at{" "}
              <a href="https://42antananarivo.mg/" target="_blank" rel="noopener noreferrer" className="text-primary font-mono font-semibold hover:underline">Ecole 42 Antananarivo</a>, passionate about systems programming, algorithms, cybersecurity, cryptography, data, and AI. Trained through project-based learning, I develop a strong technical expertise while constantly seeking new challenges.
            </p>
            <p className="text-foreground leading-relaxed mb-4">
              From low-level C/C++ systems programming to software architecture and automation, I thrive on solving complex problems and building elegant solutions. My journey through 42's curriculum has given me deep understanding of systems programming, algorithms, and software design.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me participating in CTF competitions, game jams, solving challenges on CodinGame and Codewars, or diving into new technologies and cybersecurity challenges.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center"
          >
            {/* Terminal-style avatar frame */}
            <div className="bg-card border border-border rounded-lg overflow-hidden w-full max-w-sm">
              <div className="flex items-center gap-2 px-4 py-2 bg-muted border-b border-border">
                <span className="w-3 h-3 rounded-full bg-destructive" />
                <span className="w-3 h-3 rounded-full bg-primary" />
                <span className="w-3 h-3 rounded-full bg-secondary" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">profile.sh</span>
              </div>
              <div className="p-6 font-mono text-sm text-secondary">
                <p className="mb-1"><span className="text-primary">$</span> cat about.txt</p>
                <p className="text-muted-foreground mb-3">───────────────</p>
                <p><span className="text-primary">name:</span> Elia Andriniaina</p>
                <p><span className="text-primary">school:</span> <a href="https://42antananarivo.mg/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Ecole 42 Antananarivo</a></p>
                <p><span className="text-primary">focus:</span> Software Development</p>
                <p><span className="text-primary">status:</span> <span className="text-accent">Active ●</span></p>
                <p className="mt-3"><span className="text-primary">$</span> <span className="cursor-blink">▊</span></p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-lg p-6 text-center card-hover">
              <div className="text-3xl font-mono font-bold text-primary text-glow mb-2">{s.value}</div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
