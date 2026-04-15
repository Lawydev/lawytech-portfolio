import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container-custom grid md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold text-white mb-3">LawyTech</h3>
          <p>
            Providing innovative and reliable technology solutions including
            device repair, networking, web development, and graphics design.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-accent">Home</a></li>
            <li><a href="#about" className="hover:text-accent">About</a></li>
            <li><a href="#projects" className="hover:text-accent">Projects</a></li>
            <li><a href="#services" className="hover:text-accent">Services</a></li>
            <li><a href="#contact" className="hover:text-accent">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Contact</h4>
          <p className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <FaEnvelope /> owokoniranlawal@gmail.com
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <FaPhoneAlt /> 09010020583
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaWhatsapp /> 09098919188
          </p>
        </div>
      </div>

      <div className="text-center mt-8 border-t border-gray-700 pt-4">
        <p>© {new Date().getFullYear()} LawyTech. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;