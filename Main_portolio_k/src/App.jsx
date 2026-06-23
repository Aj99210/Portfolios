// importing Browser Router to build the skeleton of our page
import { BrowserRouter } from "react-router-dom";
// bringin in all our components
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Works,
  StarsCanvas,
  Footer,
  Tech,
  Hackathons,
} from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 hero-gradient-bg">
        <div className="hero-lines-overlay">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Works />
        <Experience />
        <Tech />
        <Hackathons />
        <div className="relative z-0 ">
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
