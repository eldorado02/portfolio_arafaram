import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/eldorado02" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/andriniaina-elia" },
  { icon: Mail, label: "Email", href: "mailto:eliarafaramihanta@gmail.com" },
  { icon: Phone, label: "Phone", href: "tel:+261349244285" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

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
          {"> Let's Connect"}
        </motion.h2>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="$ enter name..."
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="terminal-input w-full rounded-md px-4 py-3 text-sm outline-none"
          />
          <input
            type="email"
            placeholder="$ enter email..."
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="terminal-input w-full rounded-md px-4 py-3 text-sm outline-none"
          />
          <textarea
            rows={5}
            placeholder="$ enter message..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="terminal-input w-full rounded-md px-4 py-3 text-sm outline-none resize-none"
          />
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-mono font-bold uppercase tracking-wider py-3 rounded-md hover:opacity-90 transition-opacity"
          >
            Send Message
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center gap-6 mt-12"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-muted-foreground hover:text-primary transition-colors hover:drop-shadow-[0_0_8px_hsl(60,100%,70%,0.5)]"
              aria-label={s.label}
            >
              <s.icon size={24} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
