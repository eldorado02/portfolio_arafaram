import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation, Trans } from "react-i18next";

const AboutSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { label: t("about.stats.projects"), value: "15+" },
    { label: t("about.stats.certifications"), value: "12" },
    { label: t("about.stats.technologies"), value: "20+" },
    { label: t("about.stats.yearsCoding"), value: "2+" },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-12"
        >
          {t("about.title")}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-foreground leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph1">
                I'm a <span className="text-primary font-mono font-semibold">Junior Software Developer</span> and student at{" "}
                <a href="https://42antananarivo.mg/" target="_blank" rel="noopener noreferrer" className="text-primary font-mono font-semibold hover:underline">42 Antananarivo</a>, highly interested in systems programming, algorithms, cybersecurity, cryptography, data, and AI. Through project-based learning, I continue to build strong technical expertise and practical experience.
              </Trans>
            </p>
            <p className="text-foreground leading-relaxed mb-4">
              {t("about.paragraph2")}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t("about.paragraph3")}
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
                <span className="ml-2 font-mono text-xs text-muted-foreground">{t("about.profile.profileFile")}</span>
              </div>
              <div className="p-6 font-mono text-sm text-secondary">
                <p className="mb-1"><span className="text-primary">$</span> {t("about.profile.cat")}</p>
                <p className="text-muted-foreground mb-3">───────────────</p>
                <p><span className="text-primary">{t("about.profile.name")}</span> {t("about.profile.nameValue")}</p>
                <p><span className="text-primary">{t("about.profile.school")}</span> <a href="https://42antananarivo.mg/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">42 Antananarivo</a></p>
                <p><span className="text-primary">{t("about.profile.focus")}</span> {t("about.profile.focusValue")}</p>
                <p><span className="text-primary">{t("about.profile.status")}</span> <span className="text-accent">{t("about.profile.statusValue")}</span></p>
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
