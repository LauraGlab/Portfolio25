import { useLanguage } from "../../../context/LanguageContext.jsx";
import RetroWindow from "../../common/RetroWindow.jsx";
import Project1 from "../../../assets/projects/projectCafechain.png";
import Project2 from "../../../assets/projects/projectCrypto.png";
import Project3 from "../../../assets/projects/projectMW.png";
import Project4 from "../../../assets/projects/projectPomodoro.png";
import "../../../css/sections/projects/Projects.css";

export default function Projects() {
  const { t } = useLanguage();

  const projectsData = [
    {
      image: Project1,
      live: "https://cafechain.vercel.app/#/",
      github: "https://github.com/LauraGlab/CafeChain",
      behance:
        "https://www.behance.net/gallery/236882071/CafeChain-UXUI-for-Coffee-Supply-Chain-Transparency",
      tech: ["React", "Solidity", "Figma"],
    },
    {
      image: Project2,
      live: "https://cryptocheck.vercel.app/#/",
      github: "https://github.com/LauraGlab/CryptoCheck",
      figma:
        "https://www.figma.com/design/lJdbZif22Ag6VYkuvZdsnW/CryptoCheck?node-id=0-1&t=61HGHwvEVHOoHXGL-1",
      tech: ["React", "Figma"],
    },
    {
      image: Project3,
      live: "https://martyna-winiarska.vercel.app/",
      github: "https://github.com/LauraGlab/MW-lawyer-website",
      tech: ["React", "Figma"],
    },
    {
      image: Project4,
      live: "https://pomo-track.vercel.app/",
      github: "https://github.com/LauraGlab/PomoTrack",
      tech: ["React"],
    },
  ];

  return (
    <section className="projects">
      <div className="projects-grid">
        {projectsData.map((project, idx) => (
          <RetroWindow
            key={idx}
            title={t("projects")[idx].title}
            className="project-card"
            tabIndex="0"
          >
            <div className="project-card__wrapper">
              <img
                src={project.image}
                alt={t("projects")[idx].title}
                className="project-image"
              />
              <div className="project-info">
                <p className="projects__description">
                  {t("projects")[idx].description}
                </p>
                <div className="tech-list" role="list">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="skill" role="listitem">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-buttons">
                  <a
                    className="button"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.live}
                    aria-label={`Live demo of ${t("projects")[idx].title}`}
                  >
                    {t("projects")[idx].btn}
                  </a>
                  <div className="button-group">
                    <a
                      className="button"
                      href={project.github}
                      style={{ width: "100%" }}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository of ${
                        t("projects")[idx].title
                      }`}
                    >
                      GitHub
                    </a>
                    {project.behance && (
                      <a
                        className="button"
                        href={project.behance}
                        style={{ width: "100%" }}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Behance project of ${
                          t("projects")[idx].title
                        }`}
                      >
                        Behance
                      </a>
                    )}
                    {project.figma && (
                      <a
                        className="button"
                        href={project.figma}
                        style={{ width: "100%" }}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Figma design of ${
                          t("projects")[idx].title
                        }`}
                      >
                        Figma
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </RetroWindow>
        ))}
      </div>
    </section>
  );
}