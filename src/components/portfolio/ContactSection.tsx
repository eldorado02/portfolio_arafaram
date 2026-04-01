import { motion, useInView } from "framer-motion";
import { useRef, useState, useLayoutEffect, useCallback } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/eldorado02" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/andriniaina-elia" },
  { icon: Mail, label: "Email", href: "mailto:eliarafaramihanta@gmail.com" },
  { icon: Phone, label: "Phone", href: "tel:+261349244285" },
];

// Magnetic social icon
const MagneticIcon = ({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof Github;
  label: string;
  href: string;
}) => {
  const iconRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!iconRef.current) return;
    const rect = iconRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(iconRef.current, {
      x: x * 0.4,
      y: y * 0.4,
      scale: 1.2,
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!iconRef.current) return;
    gsap.to(iconRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)",
    });
  }, []);

  return (
    <a
      ref={iconRef}
      href={href}
      className="text-muted-foreground hover:text-primary transition-colors p-2"
      aria-label={label}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Icon size={24} />
    </a>
  );
};

const ContactSection = () => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // GSAP animations
  useLayoutEffect(() => {
    if (!formRef.current || !socialsRef.current) return;

    const inputs = formRef.current.querySelectorAll("input, textarea, button");
    const icons = socialsRef.current.querySelectorAll("a");

    const ctx = gsap.context(() => {
      // Form inputs animation
      gsap.from(inputs, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Social icons animation
      gsap.from(icons, {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: socialsRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      // Input focus glow effect
      inputs.forEach((input) => {
        const el = input as HTMLElement;
        el.addEventListener("focus", () => {
          gsap.to(el, {
            boxShadow: "0 0 20px rgba(0, 255, 136, 0.3)",
            borderColor: "rgba(0, 255, 136, 0.5)",
            duration: 0.3,
          });
        });
        el.addEventListener("blur", () => {
          gsap.to(el, {
            boxShadow: "none",
            borderColor: "rgba(255, 255, 255, 0.1)",
            duration: 0.3,
          });
        });
      });
    });

    return () => ctx.revert();
  }, [inView]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:eliarafaramihanta@gmail.com?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div ref={ref} className="max-w-[800px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-10"
        >
          {t("contact.title")}
        </motion.h2>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder={t("contact.namePlaceholder")}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="terminal-input w-full rounded-md px-4 py-3 text-sm outline-none transition-all duration-300"
          />
          <input
            type="email"
            placeholder={t("contact.emailPlaceholder")}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="terminal-input w-full rounded-md px-4 py-3 text-sm outline-none transition-all duration-300"
          />
          <textarea
            rows={5}
            placeholder={t("contact.messagePlaceholder")}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="terminal-input w-full rounded-md px-4 py-3 text-sm outline-none resize-none transition-all duration-300"
          />
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-mono font-bold uppercase tracking-wider py-3 rounded-md hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] transition-all duration-300"
          >
            {t("contact.sendButton")}
          </button>
        </form>

        <div
          ref={socialsRef}
          className="flex justify-center gap-6 mt-12"
        >
          {socials.map((s) => (
            <MagneticIcon
              key={s.label}
              icon={s.icon}
              label={s.label}
              href={s.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
