import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Photo3DCard from "./Photo3DCard";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const } },
};

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-[0.3em] font-medium">
            01 — About
          </span>
          <h2 className="text-3xl md:text-5xl font-display italic text-foreground mt-4">
            <span className="neon-highlight">A bit about me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.p variants={fadeUp} className="text-foreground/75 text-lg font-light leading-relaxed mb-6">
              I'm S. Harsha Vardhan Reddy, a Computer Science student at KL University,
              currently in my second year. I'm passionate about building secure, scalable,
              and high-performance web applications.
            </motion.p>
            <motion.p variants={fadeUp} className="text-foreground/75 text-lg font-light leading-relaxed mb-6">
              With experience in full-stack development and a strong foundation in Python,
              I focus on creating clean, maintainable code that delivers exceptional user experiences.
            </motion.p>
            <motion.p variants={fadeUp} className="text-foreground/75 text-lg font-light leading-relaxed">
              When I'm not coding, I'm exploring new technologies, participating in hackathons,
              and continuously upskilling to stay at the cutting edge of web development.
            </motion.p>

            {/* Info blocks */}
            <motion.div variants={stagger} initial="hidden" animate={inView ? "visible" : "hidden"} className="mt-10 space-y-5">
              {[
                { label: "Education", value: "KL University", sub: "B.Tech in Computer Science — 2nd Year" },
                { label: "Location", value: "Hyderabad, India" },
                { label: "Languages", value: "English · Telugu · Hindi" },
                { label: "Interests", value: "Full-Stack Dev · FinTech · Clean Architecture" },
              ].map((item) => (
                <motion.div key={item.label} variants={fadeUp} className="border-l-2 border-foreground/20 pl-6">
                  <h3 className="text-foreground font-medium text-sm uppercase tracking-wider mb-1">{item.label}</h3>
                  <p className="text-foreground/80 font-light">{item.value}</p>
                  {item.sub && <p className="text-muted-foreground text-sm">{item.sub}</p>}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D Photo Card with parallax */}
          <motion.div style={{ y: parallaxY }}>
            <Photo3DCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
