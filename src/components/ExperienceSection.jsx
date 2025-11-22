// src/components/ExperienceSection.jsx
import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

const expVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.55 },
  }),
};

function ExperienceItem({ exp, index }) {
  return (
    <motion.li
      className="exp-item"
      custom={index}
      variants={expVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="exp-timeline-dot" />
      <div className="exp-card">
        <div className="exp-card-header">
          <div className="exp-badge-icon">
            <FiBriefcase />
          </div>
          <div>
            <h3 className="exp-role">{exp.role}</h3>
            <p className="exp-company">{exp.company}</p>
            <p className="exp-location">
              {exp.location} • {exp.mode}
            </p>
          </div>
          {exp.status && <span className="exp-status">{exp.status}</span>}
        </div>

        <p className="exp-dates">{exp.dates}</p>

        <ul className="exp-bullets">
          {exp.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <div className="exp-tags">
          {exp.tags.map((tag) => (
            <span key={tag} className="exp-tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.li>
  );
}

export default function ExperienceSection() {
  const experiences = [
    {
      role: "Summer Internship – Full-Stack JS Developer",
      company: "Bee Coders",
      location: "Ariana, Tunisia",
      mode: "Remote / On-site",
      status: "Ongoing",
      dates: "June 2025 – Present",
      points: [
        "Developing a web platform that connects freelance developers with clients.",
        "Implementing features for project search, matching and collaboration.",
        "Working with a modern JavaScript stack and Git-based workflows.",
      ],
      tags: ["React", "Node.js", "JavaScript", "MongoDB", "Git"],
    },
    {
      role: "Summer Internship – Data Analysis & Visualization",
      company: "DNEXT Intelligence SA",
      location: "Sousse, Tunisia",
      mode: "On-site",
      dates: "June 2024 – September 2024",
      points: [
        "Analyzed NDVI/EVI satellite data and crop-yield correlations.",
        "Cleaned, processed and visualized agricultural datasets.",
        "Built dashboards to highlight trends, gaps and data-quality issues.",
      ],
      tags: ["Python", "Machine Learning", "Pandas", "Google Colab"],
    },
    {
      role: "End-of-Studies Internship – Full-Stack Web Developer",
      company: "LEANIOS",
      location: "Sousse, Tunisia",
      mode: "On-site",
      dates: "February 2023 – June 2023",
      points: [
        "Developed a complete e-commerce platform with cart and admin dashboard.",
        "Integrated FROGED into the LEANIOS app to improve customer support.",
        "Followed Agile practices and collaborated using Git and code reviews.",
      ],
      tags: [
        "Ruby on Rails",
        "Tailwind CSS",
        "SQLite",
        "REST API",
        "RSpec",
        "Git",
      ],
    },
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header-center">
          <p className="section-kicker">Experience</p>
          <h2 className="section-title-lg">Professional Experience</h2>
          <p className="section-subtitle">
            A snapshot of my internships and real-world projects.
          </p>
        </div>

        <div className="exp-timeline">
          <div className="exp-timeline-line" />
          <ul className="exp-list">
            {experiences.map((exp, index) => (
              <ExperienceItem key={exp.role} exp={exp} index={index} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
