import React from "react";
import SocialIcons from "./SocialIcons";
import { Icons } from "../constants";

const Footer = () => {
  return (
    <footer className="text-white border-t border-white/10">
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10
      text-center pt-2 text-gray-400 text-sm pb-8"
      >
        <span>© 2026 Ajay Kumar. All rights reserved.</span>
        <SocialIcons Icons={Icons} />
        <span>Terms · Privacy Policy</span>
      </div>
    </footer>
  );
};

export default Footer;
