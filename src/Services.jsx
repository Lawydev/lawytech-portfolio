// src/components/Services.jsx
import { motion } from "framer-motion";
import {
  FaLaptopMedical,
  FaNetworkWired,
  FaCode,
  FaPaintBrush,
} from "react-icons/fa";

// Animation Variants
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const services = [
  {
    title: "Computer & Mobile Device Repair",
    icon: FaLaptopMedical,
    description:
      "Expert diagnosis and repair of desktops, laptops, and mobile devices. Services include screen replacement, hardware upgrades, virus removal, and system optimization to restore peak performance.",
  },
  {
    title: "Computer Networking",
    icon: FaNetworkWired,
    description:
      "Design and implementation of secure and scalable network infrastructures, including LAN/WAN setup, router configuration, wireless networking, and ongoing maintenance.",
  },
  {
    title: "Full Stack Web Development",
    icon: FaCode,
    description:
      "Development of responsive and scalable web applications using modern technologies. From frontend interfaces to backend systems, ensuring seamless user experiences.",
  },
  {
    title: "Graphics Design",
    icon: FaPaintBrush,
    description:
      "Creation of visually compelling designs such as logos, flyers, banners, and branding materials tailored to meet client needs and enhance brand identity.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative mt-24 py-24 px-6 bg-gradient-to-b from-white to-gray-100 overflow-hidden"
    >
      {/* Decorative Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My Services
        </motion.h2>

        {/* Services Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -12, scale: 1.03 }}
                className="relative group bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-lg text-center border border-white/40 transition-all duration-300"
              >
                {/* Gradient Hover Overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 via-cyan-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                {/* Icon */}
                <div className="relative z-10 mb-5 flex justify-center">
                  <div className="p-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-md group-hover:scale-110 transition">
                    <Icon size={28} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-xl font-semibold mb-3 text-gray-800">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;