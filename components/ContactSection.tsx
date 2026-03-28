import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const contacts = [
    { icon: Mail, label: "harshavardhareddy92@gmail.com", href: "mailto:harshavardhareddy92@gmail.com" },
    { icon: Phone, label: "+91 94945 85406", href: "tel:+919494585406" },
    { icon: MapPin, label: "Hyderabad, India" },
    { icon: ExternalLink, label: "harshaa.me", href: "https://harshaa.me" },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div variants={fadeUp} custom={0} initial="hidden" animate={inView ? "visible" : "hidden"} className="mb-16">
          <span className="text-xs text-muted-foreground uppercase tracking-[0.3em] font-medium">05 — Contact</span>
          <h2 className="text-3xl md:text-5xl font-display italic text-foreground mt-4"><span className="neon-highlight">Let's connect</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div variants={fadeUp} custom={0.2} initial="hidden" animate={inView ? "visible" : "hidden"}>
            <p className="text-foreground/70 font-light text-lg leading-relaxed mb-10">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of something amazing. Feel free to reach out!
            </p>
            <div className="space-y-6">
              {contacts.map((c, i) => {
                const Icon = c.icon;
                const inner = (
                  <motion.div
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 text-foreground/70 hover:text-foreground transition-colors group cursor-pointer"
                  >
                    <div className="w-10 h-10 border border-border rounded-[2px] flex items-center justify-center group-hover:border-foreground/30 group-hover:bg-foreground/5 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-light">{c.label}</span>
                  </motion.div>
                );
                return c.href ? (
                  <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div key={i}>{inner}</div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp} custom={0.4} initial="hidden" animate={inView ? "visible" : "hidden"}
            whileHover={{ y: -4 }}
            className="bg-secondary border border-border p-8 rounded-[2px] transition-colors hover:border-foreground/20"
          >
            <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-6">Why work with me</h3>
            <div className="space-y-4">
              {[
                "Strong Python programmer with analytical problem-solving skills",
                "Quick learner with a growth-oriented mindset",
                "Passionate about full-stack and fintech development",
                "Team player with clear communication skills",
                "Self-driven and consistent in upskilling",
              ].map((strength, i) => (
                <motion.div
                  key={strength}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + 0.08 * i }}
                  whileHover={{ x: 4 }}
                  className="flex gap-3 text-foreground/70 font-light text-sm cursor-default"
                >
                  <span className="text-foreground/30 shrink-0">◆</span>
                  {strength}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
