import { motion } from "framer-motion";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { staggerContainer, textVariant, floating } from "../utils/motion";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div
        className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}
      >
        <motion.div 
          className="flex flex-col justify-center items-center mt-5"
          variants={floating()}
          animate="animate"
        >
          {/* the red dot */}
          <div className="w-5 h-5 rounded-full bg-superSecondary shadow-[0_0_20px_#9f00ff]" />
          {/* the line coming down */}
          <div className="w-1 sm:h-80 h-40 bg-gradient-to-b from-superSecondary to-transparent" />
        </motion.div>
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate="show"
        >
          <motion.h1 variants={textVariant(0.1)} className={`${styles.heroHeadText} text-white `}>
            Hi, I'm <span className="text-superSecondary">Kanan</span>
          </motion.h1>
          <motion.p variants={textVariant(0.3)} className={`${styles.heroSubText} mt-2 text-white-100`}>
            Full-spectrum creator and builder:  
            Data Analyst, Data Scientist, Business Intelligence Analyst, SaaS, Web Apps, and immersive digital experiences.
          </motion.p>
        </motion.div>
      </div>

      <ComputersCanvas />
      <div className="absolute xs:bottom-10 bottomn-32 w-full flex justify-center items-center z-20">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-4 h-4 md:w-3 md:h-3 rounded-full bg-secondary mb-1 "
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
