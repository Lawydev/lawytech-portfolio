import Navbar from "../src/Navbar";
import Hero from "../src/Hero";
import About from "../src/About";
import TechStack from "../src/TechStack";
 import Projects from "../src/Projects";
import Services from "../src/Services";
 import Contact from "../src/Contact";
 import Enquiry from "../src/Enquiry";
 import Footer from "../src/Footer";

function App() {
  return (
    <div className="font-sans bg-white text-gray-800">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Services />
      <Contact />
      <Enquiry />
      <Footer />
    </div>
  );
}

export default App;