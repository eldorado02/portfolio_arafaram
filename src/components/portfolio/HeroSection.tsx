import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import StarBackground from "./StarBackground";

const lines = [
  '> Hello, World.',
  "> I'm a Junior Developer",
  "> Student @ Ecole 42 Antananarivo",
];

const HeroSection = () => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (currentLine >= lines.length) return;
    const line = lines[currentLine];
    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setDisplayedLines((prev) => {
          const copy = [...prev];
          copy[currentLine] = line.substring(0, currentChar + 1);
          return copy;
        });
        setCurrentChar((c) => c + 1);
      }, 40);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar]);

  useEffect(() => {
    const i = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(i);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <StarBackground />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
        <div className="font-mono text-left inline-block">
          {displayedLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-2xl sm:text-3xl md:text-5xl font-bold mb-3 ${
                i === 0 ? "text-primary text-glow" : "text-secondary text-glow-green"
              }`}
            >
              {line}
              {i === currentLine && currentLine < lines.length && (
                <span className={`ml-1 ${showCursor ? "opacity-100" : "opacity-0"}`}>▊</span>
              )}
            </motion.div>
          ))}
          {currentLine >= lines.length && (
            <span className={`text-2xl sm:text-3xl md:text-5xl text-secondary ml-0 ${showCursor ? "opacity-100" : "opacity-0"}`}>▊</span>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={scrollToProjects}
            className="px-8 py-3 bg-primary text-primary-foreground font-mono font-bold uppercase tracking-wider rounded-md hover:opacity-90 transition-opacity"
          >
            View My Projects
          </button>
          <a
            href="https://drive.google.com/file/d/1yzJBtTWL2R94p_Qgd9GbCGW6QBc7x_PD/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-primary text-primary font-mono font-bold uppercase tracking-wider rounded-md hover:bg-primary/10 transition-colors"
          >
            Download CV
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <ChevronDown className="text-muted-foreground animate-bounce hover:text-primary transition-colors" size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
