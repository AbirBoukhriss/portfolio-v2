// src/components/Projects.jsx
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import CarouselModal from "./CarouselModal";

import e1 from "../assets/dashbr2.jpg";
import e2 from "../assets/dashbr1.jpg";
import e3 from "../assets/dashbr3.jpg";
import e4 from "../assets/dashbr4.jpg";
import e5 from "../assets/dashbr5.jpg";
import e6 from "../assets/dashbr6.jpg";
import e7 from "../assets/dashbr7.jpg";
import e8 from "../assets/imgg1.png";
import e9 from "../assets/imgg2.png";
import e10 from "../assets/imgg3.png";
import e11 from "../assets/imgg4.png";
import e12 from "../assets/imgg5.png";
import e13 from "../assets/imgg6.png";
import c1 from "../assets/cap1.png";
import c2 from "../assets/Cap2.png";
import c3 from "../assets/Capp3.png";
import c4 from "../assets/Capp4.png";
import c5 from "../assets/Capp5.png";
import c6 from "../assets/Capp6.png";
import c7 from "../assets/Capp7.png";
import c8 from "../assets/Capp8.png";




import freelanceDemo from "../assets/0829(3).mp4";
import freeManageDemo from "../assets/capsule-video.mp4";

import s1 from "../assets/scraping1.jpg";
import s2 from "../assets/scraping2.jpg";
import s3 from "../assets/scraping3.jpg";
import s4 from "../assets/hospital1.png";
import s5 from "../assets/hospital2.png";

import d1 from "../assets/housepre1.png";
import d2 from "../assets/housepr6.png";

export default function Projects() {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState("all"); // all | web | mobile | ai

  // ====== Projects from your CV, with categories + GitHub/demo links ======
  const items = [
       {
      title: "Freelance Web Platform",
      desc: "Full-stack web platform that connects freelance developers with clients.",
      tags: ["React", "Node.js", "JavaScript", "MongoDB"],
      cover: c1,
      shots: [c1, c2, c3, c4, c5, c6, c7, c8],
      categories: ["web"],
      // j’ai choisi le front React, tu peux changer vers le backend si tu veux
      githubUrl: "https://github.com/AbirBoukhriss/frontttReactFev",
      demoUrl: freelanceDemo,
    },
        {
      title: "Movie Ratings Web Scraping",
      desc: "Full-stack app comparing IMDb and Rotten Tomatoes ratings using web scraping.",
      tags: ["Python", "Node.js", "MongoDB", "Web Scraping"],
      cover: s1,
      shots: [s1, s2, s3],
      categories: ["web"],
      githubUrl: "https://github.com/AbirBoukhriss/WebScraping",
    },
  
    {
      title: "E-commerce Platform – LEANIOS",
      desc: "End-to-end e-commerce application with cart, payment and admin dashboard.",
      tags: ["Ruby on Rails", "Tailwind CSS", "SQLite", "REST API"],
      cover: e2,
      shots: [e1, e2, e3, e4, e5, e6, e7],
      categories: ["web"],
      githubUrl: "https://github.com/AbirBoukhriss/BEAUTY-FOREVER",
    },
    {
      title: "House Price Prediction",
      desc: "Machine learning app to predict house prices with interactive UI and PDF reports.",
      tags: ["Python", "Scikit-learn", "Streamlit", "Machine Learning"],
      cover: d1,
      shots: [d1, d2],
      categories: ["ai"],
      githubUrl: "https://github.com/AbirBoukhriss/MachineLearningProject",
    },
 

    {
      title: "PHOSPITAL – Hospital Bed Availability",
      desc: "Web platform showing real-time availability of hospital beds in Tunis.",
      tags: ["Full-Stack Web", "Patients", "Admins"],
      cover: s4,
      shots: [s4, s5],
      categories: ["web"],
      githubUrl: "https://github.com/AbirBoukhriss/Hospitall",
    },
      {
      title: "FreeManage – Freelance Services Platform",
      desc: "Web platform to manage freelance projects, clients and payments.",
      tags: ["Angular", "Spring Boot", "Flutter", "MySQL"],
      cover: e8,
      shots: [e9, e10, e11, e12, e13],
      categories: ["web"],
      githubUrl: "https://github.com/jihedna/WorkHub",
       demoUrl: freeManageDemo, // 🎥 opens the mp4 demo
    },
  ];

  const openShots = (arr = []) => {
    setImages(arr);
    setOpen(true);
  };

  const filters = [
    { key: "all", label: "All" },
    { key: "web", label: "Web" },
    { key: "mobile", label: "Mobile" },
    { key: "ai", label: "AI" },
  ];

  const visibleItems =
    filter === "all"
      ? items
      : items.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title text-center">My Projects</h2>
        <p className="section-subtitle text-center">
          Discover a selection of my recent work
        </p>

        {/* --- Filter buttons --- */}
        <div className="projects-filters">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`filter-chip ${filter === f.key ? "active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* --- Project cards --- */}
        <div className="projects-grid">
          {visibleItems.map((p) => (
            <ProjectCard
              key={p.title}
              {...p}
              onOpen={() => openShots(p.shots)}
            />
          ))}
        </div>
      </div>

      <CarouselModal
        isOpen={open}
        onClose={() => setOpen(false)}
        images={images}
      />
    </section>
  );
}
