// src/components/SkillsSection.jsx
import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiTool, FiCpu, FiGitBranch } from "react-icons/fi";

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.5 },
  }),
};

function SkillCard({ icon, title, lines, index }) {
  return (
    <motion.div
      className="skill-card"
      custom={index}
      variants={cardVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6, boxShadow: "0 22px 60px rgba(15,23,42,.14)" }}
    >
      <div className="skill-icon">{icon}</div>
      <h3 className="skill-title">{title}</h3>
      {lines.map((line) => (
        <p key={line} className="skill-text">
          {line}
        </p>
      ))}
    </motion.div>
  );
}

export default function SkillsSection() {
  const items = [
    {
      icon: <FiCode />,
      title: "Web & Mobile Development",
      lines: [
        "Java, JavaScript, Python, C, PHP, SQL",
        "Angular, React, Spring Boot, Node.js, Laravel, .NET, Flutter",
      ],
    },
    {
      icon: <FiDatabase />,
      title: "Databases",
      lines: ["MySQL, MongoDB, Oracle, SQLite"],
    },
    {
      icon: <FiTool />,
      title: "Tools & Platforms",
      lines: [
        "Git, GitHub, Linux, IntelliJ, XAMPP",
        "SonarQube, SceneBuilder",
      ],
    },
    {
      icon: <FiCpu />,
      title: "AI & Data",
      lines: [
        "Machine Learning, Data Analysis, Big Data",
        "Python, Pandas, Google Colab",
      ],
    },
    {
      icon: <FiGitBranch />,
      title: "DevOps & Modeling",
      lines: ["CI/CD, Docker, UML, SysML"],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header-center">
          <p className="section-kicker">Skills</p>
          <h2 className="section-title-lg">A quick overview of my tech stack</h2>
          <p className="section-subtitle">
            Technologies I use to build modern, reliable and user-centric
            applications.
          </p>
        </div>

        <div className="skills-grid">
          {items.map((item, index) => (
            <SkillCard
              key={item.title}
              index={index}
              icon={item.icon}
              title={item.title}
              lines={item.lines}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
