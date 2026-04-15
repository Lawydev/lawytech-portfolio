// src/components/About.jsx
import { motion } from "framer-motion";
import profile from "../assets/lawal.png";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Image Section */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative w-80 h-[420px] md:w-96 md:h-[500px] rounded-3xl p-2 bg-gradient-to-br from-purple-500 via-cyan-400 to-pink-400 shadow-2xl">
            <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center overflow-hidden">
              <img
                src={profile}
                alt="Lawal Owokoniran"
                className="w-full h-full object-contain animate-float"
              />
            </div>
          </div>
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent mb-6">
            About Me
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            I am a results-driven tech professional offering comprehensive
            digital solutions, including computer and mobile device engineering,
            graphics design, full stack web development, and computer
            networking. My goal is to help businesses and individuals thrive in
            the digital age by providing innovative, efficient, and scalable
            technology services. With a keen eye for detail and a commitment to
            quality, I ensure every project meets the highest standards.
          </p>
        </motion.div>
      </div>
    </section>
  );
}