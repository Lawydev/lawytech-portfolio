// src/components/Hero.jsx
import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";

const roles = [
  "Computer & Mobile Engineer",
  "Full Stack Developer",
  "Graphics Designer",
  "Network Specialist",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 overflow-x-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-10 left-0 w-52 sm:w-72 h-52 sm:h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-0 w-52 sm:w-72 h-52 sm:h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="text-center max-w-5xl mx-auto w-full">
        
        {/* HEADING */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight px-2"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Lawal Owokoniran
          </span>
        </motion.h1>

        {/* MOVING ROLES (RESPONSIVE + SAFE) */}
        <div className="relative mt-6 sm:mt-10 overflow-hidden w-full">
          
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[var(--color-primary)] to-transparent z-10"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[var(--color-primary)] to-transparent z-10"></div>

          <motion.div
            className="flex gap-8 sm:gap-12 md:gap-16 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
          >
            {[...roles, ...roles].map((role, index) => (
              <span
                key={index}
                className="text-xs sm:text-sm md:text-lg font-semibold
                bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400
                bg-clip-text text-transparent"
              >
                {role}
                <span className="mx-4 text-accent">•</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-900 text-sm sm:text-base md:text-lg max-w-xl mx-auto mt-8 sm:mt-12 mb-10 leading-relaxed px-2"
        >
          I am a results-driven tech professional delivering innovative digital
          solutions through engineering, networking, full-stack web development,
          and creative graphics design.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto text-center bg-accent text-primary px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition"
          >
            Hire Me
          </a>

          <a
            href="#projects"
            className="w-full sm:w-auto text-center border border-accent text-accent px-6 py-3 rounded-full font-semibold hover:bg-accent hover:text-primary transition"
          >
            View Projects
          </a>
        </motion.div>

        {/* SCROLL DOWN */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.2, duration: 1.5, repeat: Infinity }}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <a
            href="#about"
            className="text-accent text-xl sm:text-2xl hover:scale-110 transition"
          >
            <FaArrowDown />
          </a>
        </motion.div>
      </div>
    </section>
  );
}