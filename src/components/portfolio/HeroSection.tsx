import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import StarBackground from "./StarBackground";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";

// Magnetic button component
const MagneticButton = ({
  children,
  className,
  onClick,
  href
}: {
  children: React.ReactNode;
  className: string;
  onClick?: () => void;
  href?: string;
}) => {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(buttonRef.current, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)",
    });
  }, []);

  if (href) {
    return (
      <a
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
};

const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  const lines = [
    t("hero.line1"),
    t("hero.line2"),
    t("hero.line3"),
  ];

  // Réinitialiser l'animation quand la langue change
  useEffect(() => {
    setDisplayedLines([]);
    setCurrentLine(0);
    setCurrentChar(0);
  }, [i18n.language]);

  useEffect(() => {
    if (currentLine >= lines.length) return;
    const line = lines[currentLine];
    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const copy = [...prev];
          copy[currentLine] = line.substring(0, currentChar + 1);
          return copy;
        });
        setCurrentChar((c) => c + 1);
      }, 40);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, 400);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar, lines]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(interval);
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
              key={`${i18n.language}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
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
          <MagneticButton
            onClick={scrollToProjects}
            className="px-8 py-3 bg-primary text-primary-foreground font-mono font-bold uppercase tracking-wider rounded-md hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] transition-all duration-300"
          >
            {t("hero.viewProjects")}
          </MagneticButton>
          <MagneticButton
            href="https://drive.google.com/file/d/1PrVhXOSaCNUKRroF_CNO0VY8oYEIfxNU/view?usp=sharing"
            className="px-8 py-3 border border-primary text-primary font-mono font-bold uppercase tracking-wider rounded-md hover:bg-primary/10 hover:shadow-[0_0_30px_rgba(0,255,136,0.3)] transition-all duration-300"
          >
            {t("hero.downloadCV")}
          </MagneticButton>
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
