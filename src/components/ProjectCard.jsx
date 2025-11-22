import { FiExternalLink, FiGithub } from "react-icons/fi";

export default function ProjectCard({
  title,
  desc,
  tags,
  cover,
  onOpen,
  githubUrl,
  demoUrl,
}) {
  const handleDemoClick = (e) => {
    e.preventDefault();
    if (demoUrl) {
      // Open video/demo in new tab
      window.open(demoUrl, "_blank", "noopener,noreferrer");
    } else if (onOpen) {
      // Fallback: open the carousel modal
      onOpen();
    }
  };

  const handleCodeClick = (e) => {
    e.preventDefault();
    if (githubUrl) {
      window.open(githubUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <article className="project-card">
      <div className="project-media">
        {cover && <img src={cover} alt={title} />}
        <button className="overlay-cta" onClick={onOpen}>
          View details
        </button>
      </div>

      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{desc}</p>

        <div className="project-tags">
          {tags.map((t) => (
            <span className="tech-badge" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="project-footer">
          {/* Demo icon */}
          <a
            className="icon-btn"
            href="#"
            onClick={handleDemoClick}
            title="Demo"
          >
            <FiExternalLink />
          </a>

          {/* GitHub icon */}
          <a
            className="icon-btn"
            href="#"
            onClick={handleCodeClick}
            title="Code"
          >
            <FiGithub />
          </a>
        </div>
      </div>
    </article>
  );
}
