import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-12 bg-secondary overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={fadeUp} custom={0} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-[0.3em] font-medium">
            04 — Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-display italic text-foreground mt-4">
            <span className="neon-highlight">Where I've worked</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            variants={fadeUp} custom={0.2} initial="hidden" animate={inView ? "visible" : "hidden"}
            whileHover={{ y: -4 }}
            className="bg-background border border-border p-8 rounded-[2px] transition-colors hover:border-foreground/20"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Internship</span>
              <span className="text-xs text-foreground/50">3 Months</span>
            </div>
            <h3 className="text-xl font-medium text-foreground mb-1">Web Development Intern</h3>
            <p className="text-sm text-foreground/60 mb-6">Pantech (Startup)</p>
            <ul className="space-y-3">
              {[
                "Developed responsive and interactive web interfaces using HTML, CSS, and JavaScript",
                "Worked on real-time projects following industry-level development practices",
                "Collaborated with team members using Git and GitHub for version control",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + 0.1 * i }}
                  className="flex gap-3 text-foreground/70 font-light text-sm"
                >
                  <span className="text-foreground/30 mt-1">—</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUp} custom={0.4} initial="hidden" animate={inView ? "visible" : "hidden"}
            whileHover={{ y: -4 }}
            className="bg-background border border-border p-8 rounded-[2px] transition-colors hover:border-foreground/20"
          >
            <div className="mb-6">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Certifications & Achievements</span>
            </div>
            <div className="space-y-5">
              {[
                { title: "Basic Problem Solving", source: "HackerRank", type: "Certified" },
                { title: "Python Programming", source: "Udemy", type: "Certified" },
                { title: "Spotify Clone", source: "Let's Upgrade", type: "Certified" },
                { title: "RAMpage V2.5", source: "24-Hour Hackathon", type: "KLH x GFG x IEEE" },
              ].map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + 0.1 * i }}
                  whileHover={{ x: 4 }}
                  className="flex items-start justify-between border-b border-border pb-4 last:border-0 last:pb-0 cursor-default"
                >
                  <div>
                    <p className="text-foreground font-medium text-sm">{cert.title}</p>
                    <p className="text-foreground/50 text-xs mt-0.5">{cert.source}</p>
                  </div>
                  <span className="text-xs text-foreground/40 shrink-0 ml-4">{cert.type}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
