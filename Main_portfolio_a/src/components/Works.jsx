import { React, useState, useEffect } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  deployed_site_link,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check screen width on component mount and on window resize
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768); // Adjust breakpoint as needed
    };

    handleResize(); // Check on component mount

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const openDeployedSite = () => {
    window.open(deployed_site_link, "_blank");
  };

  return (
    <motion.div
      variants={isDesktop ? fadeIn("up", "spring", index * 0.5, 0.75) : fadeIn("up", "tween", 0.1, 0.5)}
      whileHover={{ y: -8, scale: 1.02 }}
      className="transition-all duration-300"
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary/60 p-5 rounded-2xl sm:w-[360px] w-full"
      >
        <div className="relative w-full h-[230px]">
          <div
            onClick={openDeployedSite} // Add the onClick handler to open deployed site link
            className="w-full h-full object-cover rounded-2xl cursor-pointer"
          >
            <img
              src={image}
              alt="project_image"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
            >
              <img
                src={github}
                alt="source code"
                className="w-1/2 h-1/2 object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px] mb-2">{name}</h3>
          <motion.button
            style={
              isHovered ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle
            }
            onClick={openDeployedSite}
            onMouseEnter={() => setIsHovered(true)} // Track hover state
            onMouseLeave={() => setIsHovered(false)} // Track hover state
            whileTap={{ scale: 0.95 }}
          >
            <span>Visit Site</span>
          </motion.button>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const buttonStyle = {
  padding: "0.1em 0.25em",
  width: "13em",
  height: "4.2em",
  backgroundColor: "#212121",
  border: "0.08em solid #fff",
  borderRadius: "0.3em",
  fontSize: "12px",
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  bottom: "0.4em",
  boxShadow: "0 0.4em 0.1em 0.019em #fff",
  transition: "all 0.5s",
  color: "#fff",
};

const buttonHoverStyle = {
  transform: "translate(0, 0.4em)",
  boxShadow: "0 0 0 0 #fff",
  transition: "all 0.5s",
};

const Works = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check screen width on component mount and on window resize
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768); // Adjust breakpoint as needed
    };

    handleResize(); // Check on component mount

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <motion.div variants={isDesktop ? textVariant() : fadeIn("up", "tween", 0.1, 0.5)}>
        <p className={styles.sectionSubText}>Check Out My Work</p>
        <h2 className={styles.sectionHeadText}>Portfolio</h2>
      </motion.div>
      <div className="w-full flex z-20">
        <motion.p
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
          variants={isDesktop ? fadeIn("", "", 0.1, 1) : fadeIn("up", "tween", 0.1, 0.5)}
        >
          The following projects showcase my journey as a creator and builder.
          From psychological games and blockchain platforms to hackathon-winning
          desktop applications and real freelance work — each project represents
          a step towards building complete digital experiences. I believe in
          shipping real products, combining different technologies, and creating
          things that make people stop and say "someone actually built this?"
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "works");
