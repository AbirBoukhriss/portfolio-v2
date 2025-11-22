import { motion } from "framer-motion";
import hero from "../assets/hero.png";
import ResumePDF from "../assets/CV_Abir2026.pdf";

// Icons
import { FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="container hero" style={{ paddingTop: 80 }}>
      <div>
        <motion.h1
          className="title-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hello, I'm <br />
          <span style={{ color: "#f6b300" }}>Abir Boukhris</span>
        </motion.h1>

        <motion.p
          className="p-muted"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          style={{ maxWidth: 680 }}
        >
          Full Stack Developer passionate about creating exceptional web
          experiences.
        </motion.p>

        {/* --- Buttons --- */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.6 }}
          style={{ display: "flex", gap: 12, marginTop: 24 }}
        >
          <a href="#projects" className="btn btn-primary">View my projects</a>
          <a href="#contact" className="btn btn-outline btn-outline-invert">Contact me</a>
        </motion.div>

        {/* --- Social Icons + Resume --- */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="hero-social"
        >
          <a
            href="https://github.com/AbirBoukhriss"
            className="hero-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/abir-boukhris-a6b148257/"
            className="hero-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiLinkedin />
          </a>

          <a
            href={ResumePDF}
            className="hero-icon"
            download="Abir_Boukhris_CV.pdf"
          >
            <FiDownload />
          </a>
        </motion.div>
      </div>

      {/* Visuel plein panneau */}
      <motion.div
        className="hero-visual"
        style={{ backgroundImage: `url(${hero})` }}
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
    </section>
  );
}
