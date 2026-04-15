import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white text-gray-800">
      <div className="container-custom text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="max-w-2xl mx-auto text-gray-600 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Have a project in mind or need technical assistance? Feel free to reach
          out. I’m always available to discuss how I can help bring your ideas to
          life.
        </motion.p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          {/* Email */}
          <a
            href="mailto:owokoniranlawal@gmail.com"
            className="flex items-center gap-3 bg-accent text-white px-6 py-3 rounded-full shadow hover:scale-105 transition"
          >
            <FaEnvelope />
            owokoniranlawal@gmail.com
          </a>

          {/* Phone */}
          <a
            href="tel:09010020583"
            className="flex items-center gap-3 bg-gray-800 text-white px-6 py-3 rounded-full shadow hover:scale-105 transition"
          >
            <FaPhoneAlt />
            09010020583
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/2349010020583"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-green-500 text-white px-6 py-3 rounded-full shadow hover:scale-105 transition"
          >
            <FaWhatsapp />
            Chat on WhatsApp
          </a>
        </div>

        <p className="mt-6 text-gray-600">Alternative Phone: 09098919188</p>
      </div>
    </section>
  );
};

export default Contact;