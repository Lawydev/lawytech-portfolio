// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link, animateScroll as scroll } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaArrowUp } from "react-icons/fa";

const links = ["techstack", "services", "contact", "enquiry"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [active, setActive] = useState("techstack");

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;

      setScrolled(scrollY > 50);
      setShowScrollTop(scrollY + viewportHeight > pageHeight - 100);

      // Detect active section
      const sections = links.map((id) => document.getElementById(id));

      sections.forEach((section) => {
        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItem = (link) =>
    `cursor-pointer capitalize transition px-3 py-1 rounded-full ${
      active === link
        ? "bg-gradient-to-r from-purple-500 to-cyan-400 text-white shadow-md"
        : "text-gray-700 hover:text-purple-500"
    }`;

  return (
    <>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <motion.h1
            whileHover={{ scale: 1.05 }}
            onClick={() => scroll.scrollToTop()}
            className="text-2xl font-extrabold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent cursor-pointer"
          >
            LawyTech
          </motion.h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-4 items-center">
            {links.map((link) => (
              <li key={link}>
                <Link
                  to={link}
                  smooth
                  duration={500}
                  offset={-70}
                  onClick={() => setActive(link)}
                  className={navItem(link)}
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <div
            className="md:hidden text-2xl text-gray-700 cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white/95 backdrop-blur-md text-center py-6 shadow-lg"
            >
              {links.map((link) => (
                <li key={link} className="py-2">
                  <Link
                    to={link}
                    smooth
                    duration={500}
                    offset={-70}
                    onClick={() => {
                      setActive(link);
                      setOpen(false);
                    }}
                    className={navItem(link)}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            onClick={() => scroll.scrollToTop()}
            className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-500 to-cyan-400 text-white p-4 rounded-full shadow-lg hover:scale-110 transition z-50"
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}