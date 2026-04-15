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
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* Background Glow Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="text-center max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
            Lawal Owokoniran
          </span>
        </motion.h1>

        {/* Non-Stop Moving Roles */}
        <div className="relative mt-10 overflow-hidden">
          {/* Fade edges for a classy look */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10"></div>

          <motion.div
            className="flex w-max gap-16"
            animate={{ x: ["0%", "-20%"] }}
            transition={{
              repeat: Infinity,
              duration: 18, // Adjust speed here
              ease: "linear",
            }}
          >
            {/* Duplicate roles for seamless looping */}
            {[...roles, ...roles].map((role, index) => (
              <span
                key={index}
                className="text-xl sm:text-2xl md:text-3xl font-bold whitespace-nowrap
                           bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400
                           bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient"
              >
                {role} <span className="mx-6 text-accent">•</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-900 text-lg md:text-xl max-w-2xl mx-auto mt-12 mb-14 leading-relaxed"
        >
          I am a results-driven tech professional delivering innovative digital
          solutions through engineering, networking, full-stack web
          development, and creative graphics design. My mission is to help
          businesses and individuals thrive in the digital age with efficient
          and scalable technology services.
        </motion.p>

        {/* Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <a
            href="#contact"
            className="bg-accent text-primary px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
          >
            Hire Me
          </a>
          <a
            href="#projects"
            className="border-2 border-accent text-accent px-8 py-3 rounded-full font-semibold hover:bg-accent hover:text-primary transition duration-300"
          >
            View Projects
          </a>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.2, duration: 1.5, repeat: Infinity }}
          className="mt-16 flex justify-center"
        >
          <a
            href="#about"
            className="text-accent text-2xl hover:scale-110 transition"
            aria-label="Scroll Down"
          >
            <FaArrowDown />
          </a>
        </motion.div>
      </div>
    </section>
  );
}