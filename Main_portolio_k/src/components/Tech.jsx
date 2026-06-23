import React from "react";

import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Skill = ({ name, x, y, link }) => {
  return (
    <motion.div
      className="flex items-center justify-center rounded-full font-semibold bg-tertiary text-light py-3 px-6 hover:bg-tertiary/80 shadow-superPrimaryDark cursor-pointer absolute"
      whileHover={{ scale: 1.05 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x: x, y: y }}
      transition={{ duration: 1.5 }}
      onClick={() => window.open(link, "_blank")}
    >
      {name}
    </motion.div>
  );
};

const Tech = () => {
  return (
    <>
      <h2 className="font-Bold text-8xl w-full text-center">Skills</h2>
      <div className="w-full h-[70vh] relative flex items-center justify-center rounded-full skills-circular-bg ">
        <motion.div
          className="flex items-center justify-center rounded-full font-semibold bg-tertiary text-light p-8 shadow-superPrimaryDark cursor-pointer "
          whileHover={{ scale: 1.05 }}
        >
          Web
        </motion.div>

        <Skill
          name="HTML"
          x="-15vw"
          y="-1.5vw"
          link="https://github.com/yo-kanan"
        />
        <Skill
          name="ReactJS"
          x="17vw"
          y="4.5vw"
          link="https://github.com/yo-kanan"
        />
        <Skill
          name="SQL"
          x="-4vw"
          y="-5vw"
          link="https://github.com/yo-kanan"
        />
        <Skill
          name="NodeJS"
          x="-15vw"
          y="-11vw"
          link="https://github.com/yo-kanan"
        />
        <Skill
          name="MongoDB"
          x="0vw"
          y="9vw"
          link="https://github.com/yo-kanan"
        />
        <Skill name="Python" x="11vw" y="-9vw" link="https://github.com/yo-kanan" />
        <Skill
          name="Git"
          x="24vw"
          y="-3.5vw"
          link="https://github.com/yo-kanan"
        />
        <Skill
          name="ThreeJS"
          x="0vw"
          y="-15vw"
          link="https://github.com/yo-kanan"
        />
        <Skill
          name="Javascript"
          x="-19vw"
          y="13vw"
          link="https://github.com/yo-kanan"
        />
        <Skill
          name="Tailwind CSS"
          x="14vw"
          y="13vw"
          link="https://github.com/yo-kanan"
        />
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "");
