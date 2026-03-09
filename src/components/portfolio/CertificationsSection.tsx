import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Award } from "lucide-react";

const certs = [
  { name: "Python Essentials 2", issuer: "Cisco", link: "https://www.credly.com/badges/7dabdc06-2690-49e6-a38a-b39fda3e28f7/linked_in_profile" },
  { name: "Python Essentials 1", issuer: "Cisco", link: "https://www.credly.com/badges/8fb5a5e5-739a-4ed9-8c5b-0b4c4db8e22f/linked_in_profile" },
  { name: "C++ Essentials 1", issuer: "Cisco", link: "https://www.credly.com/badges/a8b498ee-1262-4519-8844-188e3795fff4/linked_in_profile" },
  { name: "C++ Essentials 2", issuer: "Cisco", link: "https://www.credly.com/badges/a9e959cd-1639-4f85-891d-83f773ab2a87/linked_in_profile" },
  { name: "C++ Advanced", issuer: "Cisco", link: "https://www.credly.com/badges/dac21e32-b79f-4099-b015-7fe473324182/linked_in_profile" },
  { name: "HTML Essentials", issuer: "Cisco", link: "https://www.credly.com/badges/72e3a01f-049e-4895-abf8-d4a70d9b8fdf/linked_in_profile" },
  { name: "Make Foundation", issuer: "Make", link: "https://www.credly.com/badges/ee25205e-e792-4957-b29d-816050d05b72/linked_in_profile" },
  { name: "Python Advanced", issuer: "LinkedIn Learning", link: "https://lnkd.in/es79JGCH" },
  { name: "C Certificate", issuer: "CodinGame", link: "https://www.codingame.com/certification/5NPimO5cCxF-ZjRP2tdR1w" },
  { name: "C++ Certificate", issuer: "CodinGame", link: "https://www.codingame.com/certification/ovo714FqC71NY2IR8_ajQQ" },
  { name: "Python Certificate", issuer: "CodinGame", link: "https://www.codingame.com/certification/jKESQWS6JX4-DYxuehphtw" },
  { name: "English Certificate B2", issuer: "EF SET", link: "https://cert.efset.org/en/rMEUsA" },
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
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-mono text-secondary hover:text-primary transition-colors"
              >
                <ExternalLink size={12} /> Verify
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
