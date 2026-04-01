import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="py-8 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          {t("footer.builtWith")}
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} — {t("footer.copyright")}
        </p>
        <button
          onClick={scrollTop}
          className="text-muted-foreground hover:text-primary transition-colors"
          aria-label={t("footer.backToTop")}
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
