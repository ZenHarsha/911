import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const CornerAccent = ({ className }: { className: string }) => (
  <div className={`absolute w-[7px] h-[7px] bg-foreground ${className}`} />
);

const HeroSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full overflow-hidden">
      {/* Background Video with parallax zoom */}
      <motion.div className="absolute inset-0" style={{ scale: videoScale }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_074215_04640ca7-042c-45d6-bb56-58b1e8a42489.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      {/* Content with parallax */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 md:px-12 pb-[250px]"
      >
        {/* Featured Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="mb-10"
        >
          <div className="bg-glass-bg backdrop-blur-sm rounded-full px-1.5 py-1.5 flex items-center gap-2 hover:scale-105 transition-transform cursor-default">
            <div className="bg-glass-inner backdrop-blur-md rounded-full px-4 py-1.5">
              <span className="text-xs font-medium text-cta-text tracking-wide">
                ✦ Open to Opportunities
              </span>
            </div>
            <span className="text-xs text-foreground/70 pr-3">Full-Stack Developer</span>
          </div>
        </motion.div>

        {/* Headline */}
        <div className="relative max-w-4xl text-center">
          <CornerAccent className="-top-6 -left-6" />
          <CornerAccent className="-top-6 -right-6" />
          <CornerAccent className="-bottom-6 -left-6" />
          <CornerAccent className="-bottom-6 -right-6" />

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <motion.span
              className="block text-4xl md:text-6xl lg:text-[64px] font-light text-foreground leading-tight"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            >
              I design & build
            </motion.span>
            <motion.span
              className="block text-4xl md:text-6xl lg:text-[64px] font-display italic text-foreground leading-tight mt-1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.4, 0, 0.2, 1] }}
            >
              digital experiences
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-6 text-base md:text-lg text-foreground/75 font-light max-w-xl mx-auto leading-relaxed"
          >
            Full-stack developer crafting secure, scalable web applications with
            a passion for clean code and beautiful interfaces.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-cta-bg text-cta-text font-medium px-8 py-3.5 rounded-[2px] hover:bg-foreground transition-colors text-sm tracking-wide"
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="border border-foreground/30 text-foreground font-medium px-8 py-3.5 rounded-[2px] hover:bg-foreground/10 transition-colors text-sm tracking-wide"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-12 bg-gradient-to-b from-foreground/50 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
