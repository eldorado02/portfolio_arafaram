import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          Built with React + Tailwind + Framer Motion
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} — All rights reserved
        </p>
        <button
          onClick={scrollTop}
          className="text-muted-foreground hover:text-primary transition-colors"
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
