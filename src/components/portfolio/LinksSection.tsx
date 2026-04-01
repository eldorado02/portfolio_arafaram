import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Swords, Gamepad2, ExternalLink, BookOpen } from "lucide-react";
import { useTranslation } from "react-i18next";

const links = [
  { icon: Award, label: "Credly", href: "https://www.credly.com/users/andriniaina-elia", color: "hover:text-[hsl(35,100%,55%)]" },
  { icon: BookOpen, label: "DataCamp", href: "https://www.datacamp.com/portfolio/andriniainaelia", color: "hover:text-[hsl(200,100%,50%)]" },
  { icon: Shield, label: "CryptoHack", href: "https://cryptohack.org/user/A_6564/", color: "hover:text-primary" },
  { icon: Swords, label: "Codewars", href: "https://www.codewars.com/users/eldorado02", color: "hover:text-destructive" },
  { icon: Gamepad2, label: "CodinGame", href: "https://www.codingame.com/profile/36887950bf1e6a08a4f9fdd047ce76462425406", color: "hover:text-primary" },
];

const LinksSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="links" className="py-24 px-6">
      <div ref={ref} className="max-w-[800px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-10"
        >
          {t("links.title")}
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
