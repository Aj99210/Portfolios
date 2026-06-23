import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
// bringing in the resources and images well need
import { styles } from "../styles";
import { navLinks } from "../constants";
import { menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 transition-colors duration-300 ${
        scrolled ? "bg-superPrimary/90 backdrop-blur-md shadow-lg shadow-black/30" : "bg-transparent"
      } `}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive(""); // Clear active section when clicking on logo/name
            window.scrollTo(0, 0); //scrolls to top of page
          }}
        >
          {/* bringig in image and text of our navbar */}
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            Ajay Kumar &nbsp;
            <span className="sm:block hidden">| Creator & Builder</span>
          </p>
        </Link>

        {/* Desktop navigation links */}
        <ul className="list-none hidden sm:flex flex-row gap-10">
          {/* were using map to make a linked dynamic nav list of our main sections */}
          {navLinks.map((nav) => (
            <motion.li
              key={nav.id}
              whileHover={{ scale: 1.1, textShadow: "0px 0px 8px rgb(255,255,255)" }}
              whileTap={{ scale: 0.95 }}
              className={`${
                active === nav.title ? "text-white" : "text-secondary"
              } hover:text-white text-[18px] font-medium cursor-pointer text-center transition-colors`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </motion.li>
          ))}
        </ul>
        {/* Mobile menu */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          {/* Menu icon that toggles mobile menu */}
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="menu w-[28px] h-[28px] object-contain cursor-pointer"
            onClick={() => setToggle(!toggle)} // Toggle mobile menu
          />

          {/* Mobile menu content */}
          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 absolute top-20 right-0 mx-4 my-2 min-w[140px] z-10 rounded-xl bg-tertiary/95 backdrop-blur-md border border-white/10`}
          >
            {/* Mobile navigation links */}
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {/* were using map to make a linked dynamic nav list of our main sections */}
              {navLinks.map((nav) => (
                // were using a key and a if else statement to check if the section is active
                <li
                  key={nav.id}
                  className={`${
                    active === nav.title ? "text-white" : "text-secondary"
                  }font-poppins font-medium cursor-pointer text-[16px] hover:text-superSecondary transition-colors duration-200  `}
                  onClick={() => {
                    setToggle(!toggle); // Close mobile menu
                    setActive(nav.title); // Set active section
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
