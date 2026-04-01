import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "fr" ? "en" : "fr";
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
      aria-label="Toggle language"
    >
      <span className={i18n.language === "fr" ? "text-primary" : ""}>FR</span>
      {" | "}
      <span className={i18n.language === "en" ? "text-primary" : ""}>EN</span>
    </button>
  );
};

const Navbar = () => {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { key: "home", label: t("nav.home") },
    { key: "about", label: t("nav.about") },
    { key: "skills", label: t("nav.skills") },
    { key: "projects", label: t("nav.projects") },
    { key: "certifications", label: t("nav.certifications") },
    { key: "competitions", label: t("nav.competitions") },
    { key: "links", label: t("nav.links") },
    { key: "contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="scroll-progress fixed top-0 left-0 z-[60] h-[2px]" style={{ width: `${scrollProgress}%` }} />
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled ? "bg-background/80 backdrop-blur-lg border-border" : "bg-transparent border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
          <button onClick={() => scrollTo("home")} className="font-mono text-xl font-bold text-primary text-glow">
            {"</dev>"}
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => scrollTo(link.key)}
                className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
            <LanguageSwitcher />
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border px-6 pb-6">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => scrollTo(link.key)}
                className="block w-full text-left py-3 font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-border mt-3">
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
