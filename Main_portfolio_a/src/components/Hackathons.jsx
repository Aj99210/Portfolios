import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant, zoomIn, slideIn } from "../utils/motion";
import { TrophyCanvas } from "./canvas";

// ─── Animated Counter Hook ───────────────────────────────────────────
const useCountUp = (end, duration = 2000, startCounting = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;

    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, startCounting]);

  return count;
};

// ─── Stat Card ───────────────────────────────────────────────────────
const StatCard = ({ value, suffix = "", label, index, isInView }) => {
  const count = useCountUp(value, 2000, isInView);

  return (
    <motion.div
      variants={zoomIn(index * 0.2, 0.6)}
      className="hackathon-stat-card group"
    >
      <div className="hackathon-stat-card-inner">
        <div className="hackathon-stat-card-shine" />
        <h3 className="hackathon-stat-number">
          {count}
          {suffix}
        </h3>
        <p className="text-secondary text-[12px] sm:text-[13px] font-medium mt-1.5 text-center">
          {label}
        </p>
      </div>
    </motion.div>
  );
};

// ─── Hackathon Victory Card ──────────────────────────────────────────
const hackathonWins = [
  {
    name: "Hackathon #1",
    tagline: "First victory, first fire 🔥",
    color: "#D03D56",
  },
  {
    name: "Hackathon #2",
    tagline: "Back-to-back dominance 💪",
    color: "#4B8CE1",
  },
  {
    name: "Hackathon #3",
    tagline: "Hat-trick of wins 🎩",
    color: "#9F00FF",
  },
  {
    name: "Hackathon #4",
    tagline: "The streak lives on 🏆",
    color: "#D03D56",
  },
];

const VictoryCard = ({ hack, index }) => (
  <motion.div
    variants={fadeIn("up", "spring", 0.3 + index * 0.15, 0.75)}
    whileHover={{ y: -4, scale: 1.02 }}
    className="hackathon-victory-card group"
  >
    <div className="hackathon-victory-card-inner">
      {/* Shine sweep on hover */}
      <div className="hackathon-card-shine-sweep" />

      {/* Win number badge */}
      <div
        className="hackathon-win-badge"
        style={{
          background: `linear-gradient(135deg, ${hack.color}, ${hack.color}88)`,
        }}
      >
        <span className="text-white font-black text-[13px]">#{index + 1}</span>
      </div>

      <div className="ml-3 flex-1 min-w-0">
        <h4 className="text-white font-bold text-[14px] group-hover:text-superSecondary transition-colors duration-300 truncate">
          {hack.name}
        </h4>
        <p className="text-secondary text-[12px] mt-0.5 truncate">
          {hack.tagline}
        </p>
      </div>

      {/* Trophy icon */}
      <div className="text-[18px] opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 flex-shrink-0">
        🏆
      </div>
    </div>
  </motion.div>
);

// ─── Floating Particles ──────────────────────────────────────────────
const Particles = () => {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1.5,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 6,
    duration: Math.random() * 4 + 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="hackathon-particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

// ─── Main Section ────────────────────────────────────────────────────
const Hackathons = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="relative">
      {/* Background effects */}
      <Particles />
      <div className="hackathon-bg-glow" />

      <div className="flex xl:flex-row flex-col-reverse gap-6 xl:gap-10 relative z-10">
        {/* ─── Left Column: Content ─────────────────────────────── */}
        <div className="flex-[1.2] min-w-0">
          {/* Header */}
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>The Winning Streak</p>
            <h2 className="text-white font-black md:text-[50px] sm:text-[42px] xs:text-[34px] text-[28px] leading-tight">
              Hackathon{" "}
              <span className="hackathon-gradient-text">Champion.</span>
            </h2>
          </motion.div>

          {/* Win Streak Badge */}
          <motion.div
            variants={zoomIn(0.3, 0.8)}
            className="mt-4 mb-5 inline-block"
          >
            <div className="win-streak-badge">
              <div className="win-streak-badge-glow" />
              <span className="win-streak-badge-text">
                🔥 100% WIN STREAK 🔥
              </span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeIn("", "", 0.2, 1)}
            className="text-secondary text-[14px] sm:text-[15px] max-w-xl leading-[24px] sm:leading-[26px] mb-6"
          >
            I entered the hackathon arena and{" "}
            <span className="text-white font-semibold">never lost</span>.
            Winning{" "}
            <span className="hackathon-gradient-text font-bold">
              4 hackathons
            </span>{" "}
            within the first 2 years of college with a{" "}
            <span className="text-superSecondary font-bold">
              100% winning record
            </span>
            . Every competition entered, every trophy claimed. From ideation to
            execution under pressure — I thrive where others fold.
          </motion.p>

          {/* Stat Counters */}
          <div className="flex gap-3 sm:gap-4 mb-6">
            <StatCard
              value={4}
              label="Hackathons Won"
              index={0}
              isInView={isInView}
            />
            <StatCard
              value={100}
              suffix="%"
              label="Win Rate"
              index={1}
              isInView={isInView}
            />
            <StatCard
              value={2}
              label="Years in College"
              index={2}
              isInView={isInView}
            />
          </div>

          {/* Victory Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {hackathonWins.map((hack, index) => (
              <VictoryCard key={index} hack={hack} index={index} />
            ))}
          </div>
        </div>

        {/* ─── Right Column: 3D Trophy ──────────────────────────── */}
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className="xl:flex-[0.8] xl:h-[500px] md:h-[380px] h-[280px] relative"
        >
          {/* Aura behind the trophy */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="hackathon-trophy-aura" />
          </div>
          <div className="relative z-10 w-full h-full">
            <TrophyCanvas />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Hackathons, "hackathons");
