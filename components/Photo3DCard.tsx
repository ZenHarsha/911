import { useRef, useState } from "react";
import { motion } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.png";

const Photo3DCard = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setRotateX((y - 0.5) * -25);
    setRotateY((x - 0.5) * 25);
    setGlareX(x * 100);
    setGlareY(y * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareX(50);
    setGlareY(50);
  };

  return (
    <div className="flex items-center justify-center" style={{ perspective: "1200px" }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative w-64 h-80 md:w-72 md:h-96 rounded-[2px] cursor-pointer group"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Glow ring behind the card */}
        <div
          className="absolute -inset-1 rounded-[4px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "linear-gradient(135deg, rgba(137,170,204,0.3), rgba(78,133,191,0.15))",
            filter: "blur(12px)",
          }}
        />

        {/* Card body */}
        <div className="relative w-full h-full overflow-hidden rounded-[2px] border border-foreground/10 bg-card">
          {/* Photo */}
          <img
            src={profilePhoto}
            alt="Harsha Vardhan Reddy"
            className="w-full h-full object-cover object-top"
          />

          {/* Gradient overlay at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

          {/* Name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5" style={{ transform: "translateZ(30px)" }}>
            <p className="text-foreground font-display italic text-xl">Harsha</p>
            <p className="text-muted-foreground text-xs uppercase tracking-[0.2em] mt-1">
              Full-Stack Developer
            </p>
          </div>

          {/* Glare effect */}
          <div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
            }}
          />
        </div>

        {/* Corner accents */}
        <div className="absolute -top-1 -left-1 w-[7px] h-[7px] bg-foreground" style={{ transform: "translateZ(20px)" }} />
        <div className="absolute -top-1 -right-1 w-[7px] h-[7px] bg-foreground" style={{ transform: "translateZ(20px)" }} />
        <div className="absolute -bottom-1 -left-1 w-[7px] h-[7px] bg-foreground" style={{ transform: "translateZ(20px)" }} />
        <div className="absolute -bottom-1 -right-1 w-[7px] h-[7px] bg-foreground" style={{ transform: "translateZ(20px)" }} />
      </motion.div>
    </div>
  );
};

export default Photo3DCard;
