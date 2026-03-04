import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Award } from "lucide-react";

const certs = [
  { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", date: "2024", },
  { name: "Docker Essentials", issuer: "Docker Inc.", date: "2024", },
  { name: "JavaScript Algorithms", issuer: "freeCodeCamp", date: "2023", },
  { name: "React Developer", issuer: "Meta", date: "2023", },
  { name: "Linux Fundamentals", issuer: "Linux Foundation", date: "2023", },
];

const CertificationsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-mono font-bold text-primary text-glow mb-10"
        >
          {"// Certifications"}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="bg-card border border-border rounded-lg p-5 card-hover group relative overflow-hidden"
            >
              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary/5 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700" />
              
              <Award className="text-primary mb-3" size={24} />
              <h3 className="font-mono font-bold text-foreground mb-1">{c.name}</h3>
              <p className="text-muted-foreground text-sm">{c.issuer}</p>
              <p className="text-muted-foreground text-xs font-mono mt-1">{c.date}</p>
              <button className="mt-3 flex items-center gap-1 text-xs font-mono text-secondary hover:text-primary transition-colors">
                <ExternalLink size={12} /> Verify
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
