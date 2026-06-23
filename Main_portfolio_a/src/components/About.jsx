import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

import { SectionWrapper } from "../hoc";
import josh from "../assets/josh-profile.jpg";

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        whileHover={{ y: -8, scale: 1.02 }}
        className="w-full super-gradient p-[1px] rounded-[20px] shadow-card transition-shadow hover:shadow-[0_0_20px_#9f00ff]"
      >
        {/* this specifically will control how our objects tilt around mouse */}
        <div
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="bg-tertiary/80 rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
        >
          <img
            src={icon}
            alt={title}
            className="w-16 h-16 object-contain"
          ></img>
          <h3 className="text-white text-[20px] font-bold text-center">
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>About Me</h2>
      </motion.div>
      <div className="md:flex md:inline">
        {/* allows us to fade in text through 4 variables direction, type, delay, adn duration of animation */}
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          whileInView={fadeIn("", "", 0.1, 1)}
          className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px] sm:w-full lg:w-1/2 md:w-full"
        >
          I'm Ajay Kumar, a second-year Computer Science student from India and
          a full-spectrum creator who thrives on building complete digital
          products. From games in Godot and Unity, to SaaS platforms, desktop
          applications, blockchain systems, and immersive 3D experiences — I
          love combining engineering with creativity. I've won multiple
          hackathons, shipped freelance projects, built AR filters reaching
          millions of users, and constantly push the boundaries of what's
          possible. I believe software is a form of creativity, and my goal is
          to become someone capable of building entire digital worlds.
        </motion.p>
        <img
          src={josh}
          sizes="(max-width: 767px) 100vw, (max-width: 991px) 58vw, (max-width: 1279px) 46vw, 48vw"
          alt="A photo of Ajay Kumar."
          className="rounded-none sm:w-full sm:h-1/3  md:h-1/2 md:w-1/2  md:rounded-none lg:mt-0 lg:px-10  lg:w-1/2 lg:rounded-none xl:rounded-full "
        />
      </div>
      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
