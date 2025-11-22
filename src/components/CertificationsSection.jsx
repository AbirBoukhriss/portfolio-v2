// src/components/CertificationsSection.jsx
import { motion } from "framer-motion";
import { FiAward, FiExternalLink } from "react-icons/fi";

const certVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.5 },
  }),
};

function CertificationCard({ cert, index }) {
  return (
    <motion.div
      className="cert-card"
      custom={index}
      variants={certVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6, boxShadow: "0 24px 70px rgba(15,23,42,.16)" }}
    >
      <div className="cert-icon-wrap">
        <FiAward />
      </div>
      <h3 className="cert-title">{cert.title}</h3>
      <p className="cert-org">{cert.org}</p>
      <p className="cert-date">{cert.date}</p>

      {cert.link && (
        <a
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className="cert-link"
        >
          <FiExternalLink className="cert-link-icon" />
          <span>View credential</span>
        </a>
      )}
    </motion.div>
  );
}

export default function CertificationsSection() {
  const certs = [
    {
      title: "Scrum Fundamentals Certified",
      org: "SCRUMstudy",
      date: "October 2024",
      link:
        "https://www.linkedin.com/in/abir-boukhris-a6b148257/details/certifications/1730839308938/",
    },
    {
      title: "Fundamentals of Deep Learning",
      org: "NVIDIA",
      date: "2024",
      link:
        "https://learn.nvidia.com/certificates?id=342859f705f042aa94286442e18d4e50",
    },
    {
      title: "Front-end Development with React v2",
      org: "Meta / Coursera (Credly)",
      date: "2024",
      link:
        "https://www.credly.com/badges/1b41c70e-ed70-4239-a625-ddcb349a08b3/linked_in_profile",
    },
    {
      title: "JavaScript Programming Essentials",
      org: "Cisco / Credly",
      date: "2024",
      link:
        "https://www.credly.com/badges/f320aedd-6c74-49d3-96af-1fe68984873a/linked_in_profile",
    },
  ];

  return (
    <section id="certifications" className="cert-section">
      <div className="container">
        <div className="section-header-center">
          <p className="section-kicker">Certifications</p>
          <h2 className="section-title-lg">Continuous Learning</h2>
          <p className="section-subtitle">
            Industry-recognized certifications that strengthen my technical
            expertise.
          </p>
        </div>

        <div className="cert-grid">
          {certs.map((c, index) => (
            <CertificationCard key={c.title} cert={c} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
