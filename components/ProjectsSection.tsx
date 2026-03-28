import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-commerce Platform",
    description: "A fully responsive e-commerce website featuring dynamic product listings and a secure checkout experience.",
    tech: ["React", "Next.js", "Tailwind CSS", "Supabase"],
    link: "https://www.fixitkurnool.in/",
    number: "01",
  },
  {
    title: "AI-Powered DSA Practice Platform",
    description: "An interactive platform for students to practice Data Structures and Algorithms with AI-generated hints, personalized question sets, and real-time performance feedback.",
    tech: ["React", "TypeScript", "AI", "Supabase"],
    link: "https://www.syntax-master.tech/",
    number: "02",
  },
  {
    title: "Student_Block",
    description: "A futuristic student resource webpage enhances learning efficiency and fosters academic success.",
    tech: ["Next.js", "Tailwind CSS", "Supabase"],
    link: "https://zenharsha.github.io/student-info-/",
    number: "03",
  },
  {
    title: "D-T-I PROJECT (Smart Vehicles)",
    description: "A simple and secure login page that allows users to access the web cam using Unique Id and pass.",
    tech: ["JavaScript", "REST API", "Auth"],
    link: "https://zenharsha.github.io/student-info-/",
    number: "04",
  },
  {
    title: "Cafeteria Budget Manager",
    description: "Innovative and UX Budget Manager for cafeteria operations and expense tracking.",
    tech: ["React", "Supabase", "Tailwind CSS"],
    link: "https://zenharsha.github.io/Cafe-Budget/",
    number: "05",
  },
  {
    title: "Attendance Calculator",
    description: "Manage your Attendance with this Classy Project featuring real-time tracking and analytics.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://zenharsha.github.io/Attendance/",
    number: "06",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-[0.3em] font-medium">
            03 — Projects
          </span>
          <h2 className="text-3xl md:text-5xl font-display italic text-foreground mt-4">
            <span className="neon-highlight">Featured Projects</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.4, 0, 0.2, 1] as const }}
              whileHover={{ y: -8, borderColor: "rgba(137,170,204,0.3)" }}
              className="group border border-border rounded-[2px] p-7 bg-card transition-all cursor-default flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted-foreground font-mono">{project.number}</span>
                {project.link && (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.3, rotate: -15 }}
                    className="text-foreground/50 hover:text-foreground transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                )}
              </div>
              <h3 className="text-lg md:text-xl font-medium text-foreground mb-3 group-hover:text-foreground transition-colors">
                {project.title}
              </h3>
              <p className="text-foreground/60 font-light leading-relaxed text-sm flex-1 mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <motion.span
                    key={t}
                    whileHover={{ scale: 1.1 }}
                    className="text-xs text-foreground/60 border border-border px-3 py-1 rounded-[2px] transition-colors hover:border-foreground/30"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>

              {project.link ? (
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  className="mt-5 inline-block text-sm font-medium bg-destructive text-destructive-foreground px-5 py-2 rounded-[2px] transition-colors hover:bg-destructive/90 w-fit"
                >
                  View Project
                </motion.a>
              ) : (
                <span className="mt-5 inline-block text-sm font-medium bg-destructive/80 text-destructive-foreground px-5 py-2 rounded-[2px] w-fit opacity-70">
                  View Project
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
