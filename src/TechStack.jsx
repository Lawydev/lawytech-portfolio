// src/components/TechStack.jsx
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaTools,
  FaPhp,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiSupabase,
  SiFigma,
  SiCanva,
  SiCoreldraw,
} from "react-icons/si";

const tools = [
  { name: "React", icon: FaReact, color: "text-cyan-400" },
  { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
  { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
  { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Supabase", icon: SiSupabase, color: "text-emerald-400" },
  { name: "Git", icon: FaGitAlt, color: "text-red-500" },
  { name: "Figma", icon: SiFigma, color: "text-pink-500" },

  // NEW ADDED TOOLS
  { name: "PHP", icon: FaPhp, color: "text-indigo-500" },
  
  { name: "CorelDRAW", icon: SiCoreldraw, color: "text-green-600" },
  { name: "Canva", icon: SiCanva, color: "text-cyan-500" },
  { name: "Hardware Diagnostics", icon: FaTools, color: "text-gray-600" },
];

export default function TechStack() {
  return (
    <section id="techstack" className="my-24 px-6">
      {/* Glow Background */}
      <div className="relative max-w-6xl mx-auto">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full"></div>

        {/* Glass Container */}
        <div className="relative bg-white/60 backdrop-blur-lg rounded-3xl shadow-2xl py-14 px-8 md:px-12 border border-white/30">

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-center text-accent mb-12"
          >
            Tech Stack
          </motion.h2>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {tools.map((tool, index) => {
              const Icon = tool.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.1, rotate: 4 }}
                  transition={{ duration: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition duration-300"
                >
                  <Icon className={`text-5xl mx-auto mb-4 ${tool.color}`} />

                  <p className="font-semibold text-gray-700 text-sm">
                    {tool.name}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}