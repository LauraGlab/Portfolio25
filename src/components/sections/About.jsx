import { useLanguage } from "../../context/LanguageContext.jsx";
import { Link } from "react-router-dom";
import RetroWindow from "./../common/RetroWindow.jsx";
import AboutImg from "./../../assets/aboutMe.png";
import "../../css/sections/About.css";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="about" id="about">
      <div className="about__content">
        <div className="about__image-wrapper">
          <img src={AboutImg} alt={t("about.title")} className="about__image" />
          <div className="sparkle-container">
            {Array.from({ length: 15 }).map((_, idx) => (
              <span key={idx} className="sparkle" aria-hidden="true"></span>
            ))}
          </div>
        </div>
        <RetroWindow title={t("about.title")} className="about__text">
          <div>
            <p>{t("about.text")}</p>
            <ul className="about__skills">
              <li className="skill">React</li>
              <li className="skill">CSS</li>
              <li className="skill">HTML</li>
              <li className="skill">JavaScript</li>
              <li className="skill">Figma</li>
              <li className="skill">{t("about.skillFirst")}</li>
              <li className="skill">Solidity ({t("about.skillDesc")})</li>
            </ul>
            <Link
              className="button"
              to="/contact"
              aria-label={`Go to ${t("contact.title")} section`}
            >
              {t("contact.title")}
            </Link>
          </div>
        </RetroWindow>
      </div>
    </div>
  );
}
