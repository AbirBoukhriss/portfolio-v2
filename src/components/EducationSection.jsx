// src/components/EducationSection.jsx
import { motion } from "framer-motion";
import { FiBookOpen, FiCalendar, FiMapPin } from "react-icons/fi";
import ResumePDF from "../assets/CV_Abir2026.pdf";   // <-- 🚀 IMPORT ICI

const eduVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.55 },
  }),
};

function EducationCard({ item, index }) {
  return (
    <motion.li
      className="edu-card"
      custom={index}
      variants={eduVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -6, boxShadow: "0 22px 60px rgba(15,23,42,.14)" }}
    >
      <div className="edu-icon-wrap">
        <FiBookOpen />
      </div>

      <div className="edu-main">
        <h3 className="edu-title">{item.title}</h3>
        <p className="edu-school">{item.school}</p>
        <p className="edu-location">
          <FiMapPin className="edu-location-icon" />
          {item.location}
        </p>

        <p className="edu-dates">
          <FiCalendar className="edu-dates-icon" />
          {item.dates}
        </p>

        {item.desc && <p className="edu-desc">{item.desc}</p>}
      </div>
    </motion.li>
  );
}

export default function EducationSection() {
  const items = [
    {
      title: "Engineering Cycle – Software Engineering (1st & 2nd Year)",
      school: "ESPRIM – Higher School of Engineering",
      location: "Monastir, Tunisia",
      dates: "September 2023 – May 2025",
      desc:
        "Co-constructed national Engineering Cycle in Software Engineering and Computer Systems.",
    },
    {
      title:
        "Co-Constructed National Bachelor’s Degree – Software Engineering & Computer Systems",
      school: "EPI Digital School",
      location: "Sousse, Tunisia",
      dates: "September 2020 – May 2023",
      desc: "Diploma in Software Engineering and Computer Systems.",
    },
  ];

  return (
    <section id="education" className="edu-section">
      <div className="container">
        {/* Titre + bouton CV */}
        <div className="edu-header">
          <div className="section-header-center" style={{ textAlign: "left" }}>
            <p className="section-kicker">Education</p>
            <h2 className="section-title-lg">Academic Background</h2>
            <p className="section-subtitle">
              A summary of my academic journey in software engineering and
              computer systems.
            </p>
          </div>

          {/* Bouton CV 100% fonctionnel */}
          <a
            href={ResumePDF}
            className="edu-cv-btn"
            target="_blank"
            rel="noopener noreferrer"
            download="CV_Abir_Boukhris.pdf"
          >
            <span className="edu-cv-icon">⬇</span>
            Download my resume
          </a>
        </div>

        <ul className="edu-list">
          {items.map((item, index) => (
            <EducationCard key={item.title} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
