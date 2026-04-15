// src/components/Projects.jsx
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaTiktok } from "react-icons/fa";

// ✅ Correct image paths
import project1 from "../assets/afribuy.jpg";
import project2 from "../assets/login.png";

const projects = [
  {
    title: "Afribuy Marketplace Platform",
    description:
      "A multi-vendor marketplace where users can buy, sell, and exchange goods across different categories. I contributed to the frontend development and managed the platform’s social media presence across multiple platforms.",
    image: project1,
    live: "https://www.tiktok.com/@afribuy_ng",
    github: null,
    tiktok: "https://www.tiktok.com/@afribuy_ng",
    roles: ["Frontend Contribution", "Social Media Team Lead"],
    technologies: ["UI Design", "CorelDRAW", "Photoshop"],
    highlight: "Marketplace Platform",
  },
  {
    title: "Secure Real-Time Chatroom App",
    description:
      "A private real-time chatroom hosted on Vercel, enabling secure and seamless conversations with a focus on speed, privacy, and scalability.",
    image: project2,
    live: "https://frontend-chat-rose.vercel.app",
    github: null,
    tiktok: null,
    roles: ["UI/UX Design", "Frontend & Backend Development"],
    technologies: ["React", "Node.js", "Supabase", "Vercel"],
    highlight: "Real-Time Messaging",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-gradient-to-b from-white to-gray-100"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 bg-clip-text text-transparent"
        >
          Featured Projects
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200"
            >
              {/* Clickable Image */}
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                  <FaExternalLinkAlt className="text-white text-2xl" />
                </div>
              </a>

              {/* Content */}
              <div className="p-6">
                {/* Highlight Badge */}
                <span className="text-xs bg-gradient-to-r from-purple-500 to-cyan-400 text-white px-3 py-1 rounded-full">
                  {project.highlight}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold mt-3 mb-2 text-gray-800">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Roles */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.roles.map((role, i) => (
                    <span
                      key={i}
                      className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-cyan-100 text-cyan-600 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
                    >
                      View Live <FaExternalLinkAlt />
                    </a>
                  )}

                  {project.tiktok && (
                    <a
                      href={project.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                    >
                      TikTok <FaTiktok />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-900 transition"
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