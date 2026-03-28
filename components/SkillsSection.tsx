import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "UI/UX Optimization"] },
  { category: "Backend", items: ["Supabase", "REST API Design", "Authentication (JWT / OAuth)", "Server-Side Rendering (Next.js)"] },
  { category: "Database", items: ["MySQL", "Supabase (Realtime DB)"] },
  { category: "Tools & Workflow", items: ["Git", "GitHub", "Vercel", "Postman", "VS Code"] },
  { category: "Engineering Concepts", items: ["Scalable Architecture", "Component-Based Design", "Performance Optimization", "API Integration"] },
  { category: "AI & Automation", items: ["AI-Assisted Development", "Prompt Engineering", "Rapid Prototyping", "Workflow Automation"] },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, delay: 0.08 * i, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 bg-secondary overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-[0.3em] font-medium">
            02 — Skills
          </span>
          <h2 className="text-3xl md:text-5xl font-display italic text-foreground mt-4">
            <span className="neon-highlight">My toolkit</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.2)" }}
              className="bg-background border border-border p-6 rounded-[2px] group transition-colors cursor-default"
            >
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-5">
                {skill.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, j) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.08 * i + 0.04 * j }}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(137,170,204,0.15)" }}
                    className="text-xs text-foreground/70 bg-secondary px-3 py-1.5 rounded-[2px] font-light cursor-default transition-colors"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
