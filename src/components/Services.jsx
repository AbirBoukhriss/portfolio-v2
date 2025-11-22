import { FiZap, FiAward, FiCode, FiFeather } from "react-icons/fi";
import { motion } from "framer-motion";

function Box({ icon, title, text }) {
  return (
    <motion.div
      className="card service-card"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      <div className="card-body" style={{ textAlign: "center" }}>
        <div className="service-icon">{icon}</div>
        <h3 className="service-title">{title}</h3>
        <p className="p-muted">{text}</p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-grid">
          <Box
            icon={<FiCode />}
            title="Web Development"
            text="Modern and high-performance applications"
          />
          <Box
            icon={<FiFeather />}
            title="UI/UX Design"
            text="Elegant and intuitive interfaces"
          />
          <Box
            icon={<FiZap />}
            title="Performance"
            text="Optimization and fast execution"
          />
          <Box
            icon={<FiAward />}
            title="Quality"
            text="Clean, reliable, and maintainable code"
          />
        </div>
      </div>
      <br></br>
      <br></br>
    </section>
  );
}
