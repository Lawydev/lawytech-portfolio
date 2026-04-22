// src/components/Projects.jsx
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaTiktok, FaGithub } from "react-icons/fa";

import project1 from "../assets/afribuy.jpg";
import project2 from "../assets/login.png";

const projects = [
  {
    title: "Afribuy Marketplace",
    description:
      "Multi-vendor marketplace where users can buy, sell and exchange goods across different regions. Contributed to frontend development and managed social media growth.",
    image: project1,
    live: "https://www.tiktok.com/@afribuy_ng",
    tiktok: "https://www.tiktok.com/@afribuy_ng",
    roles: ["Frontend", "Social Media Team Lead"],
    tech: ["UI Design", "CorelDRAW", "Photoshop"],
    tag: "Marketplace",
  },
  {
    title: "Real-Time Chatroom App",
    description:
      "Secure chatroom hosted on Vercel for real-time private messaging, enabling secure and seamless conversations with a focus on speed, privacy and scalability.",
    image: project2,
    live: "https://frontend-chat-rose.vercel.app",
    roles: ["UI/UX", "Full Stack"],
    tech: ["React", "Node.js", "Supabase", "Vercel"],
    tag: "Messaging",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-4 bg-gradient-to-b from-white to-gray-100"
    >
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 bg-clip-text text-transparent"
        >
          Featured Projects
        </motion.h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
            >

              {/* IMAGE (UNIFORM HEIGHT FIX) */}
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden">

                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                    <FaExternalLinkAlt className="text-white text-xl" />
                  </div>

                </div>
              </a>

              {/* CONTENT */}
              <div className="p-5">

                <span className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full">
                  {p.tag}
                </span>

                <h3 className="text-lg font-bold mt-2 text-gray-800">
                  {p.title}
                </h3>

                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  {p.description}
                </p>

                {/* ROLES */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {p.roles?.map((r, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 px-2 py-1 rounded"
                    >
                      {r}
                    </span>
                  ))}
                </div>

                {/* TECH */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {p.tech?.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-cyan-100 text-cyan-600 px-2 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* LINKS */}
                <div className="flex gap-3 mt-4 text-sm">

                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-purple-600 hover:underline"
                    >
                      Live <FaExternalLinkAlt />
                    </a>
                  )}

                  {p.tiktok && (
                    <a
                      href={p.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-black hover:underline"
                    >
                      TikTok <FaTiktok />
                    </a>
                  )}

                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-gray-800 hover:underline"
                    >
                      GitHub <FaGithub />
                    </a>
                  )}

                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}