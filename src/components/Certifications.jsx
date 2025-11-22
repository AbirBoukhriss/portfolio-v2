// src/components/Certifications.jsx
import React from "react";

const certifications = [
  {
    title: "Scrum Fundamentals Certified",
    issuer: "CertiProf",
    description: "Introduction to Scrum framework and agile principles.",
    link: "https://www.linkedin.com/in/abir-boukhris-a6b148257/details/certifications/1730839308938/",
  },
  {
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    description: "Core concepts of deep learning and GPU-accelerated AI.",
    link: "https://learn.nvidia.com/certificates?id=342859f705f042aa94286442e18d4e50",
  },
  {
    title: "Front-End Development with React (V2)",
    issuer: "Meta",
    description: "Modern React front-end development best practices.",
    link: "https://www.credly.com/badges/1b41c70e-ed70-4239-a625-ddcb349a08b3/linked_in_profile",
  },
  {
    title: "JavaScript Programming Essentials",
    issuer: "Meta",
    description: "Fundamentals of JavaScript for web development.",
    link: "https://www.credly.com/badges/f320aedd-6c74-49d3-96af-1fe68984873a/linked_in_profile",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="cert-section">
      <div className="container">
        <h2 className="section-title text-center">Certifications</h2>
        <p className="section-subtitle text-center">
          Courses and certifications that strengthen my technical skills
        </p>

        <div className="cert-grid">
          {certifications.map((c) => (
            <div key={c.title} className="card cert-card">
              <div className="card-body">
                <h3 className="cert-title">{c.title}</h3>
                <div className="cert-issuer">{c.issuer}</div>
                <p className="cert-desc">{c.description}</p>
                <a
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-link"
                >
                  View credential
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
