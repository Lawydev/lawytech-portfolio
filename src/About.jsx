// src/components/About.jsx
import { motion } from "framer-motion";
import profile from "../assets/lawal.png";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* IMAGE */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          {/* 🔥 Thicker Gradient Border */}
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md p-[6px] rounded-[2rem] bg-gradient-to-br from-purple-500 via-cyan-400 to-pink-400 shadow-2xl">

            {/* Inner Container */}
            <div className="bg-white rounded-[1.6rem] overflow-hidden flex items-center justify-center">

              <img
                src={profile}
                alt="Lawal Owokoniran"
                className="w-full h-auto object-contain animate-float"
              />

            </div>
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center md:text-left"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-accent mb-6">
            About Me
          </h2>

          <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
            I am a results-driven tech professional offering comprehensive
            digital solutions, including computer and mobile device engineering,
            graphics design, full stack web development, and computer networking.
            My goal is to help businesses and individuals thrive in the digital
            age by delivering innovative, efficient, and scalable solutions.
          </p>
        </motion.div>

      </div>
    </section>
  );
}