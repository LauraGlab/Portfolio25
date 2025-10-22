import { useDarkMode } from "../../context/DarkModeContext.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { FaGithub, FaLinkedin, FaInstagram, FaBehance } from "react-icons/fa";
import "../../css/layout/NavBarBottom.css";

export default function NavbarBottom() {
  const { toggleLang, lang, t } = useLanguage();
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className="navbar-bottom">
      <div className="navbar-bottom__links">
        <a
          href="https://github.com/LauraGlab"
          target="_blank"
          rel="noopener noreferrer"
          className="button"
          aria-label="GitHub profile"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/laura-glab/"
          target="_blank"
          rel="noopener noreferrer"
          className="button"
          aria-label="LinkedIn profile"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://www.behance.net/lauragb4"
          target="_blank"
          rel="noopener noreferrer"
          className="button"
          aria-label="Behance profile"
        >
          <FaBehance />
        </a>
      </div>
      <div className="navbar-bottom__display">
        <p>
          {t("navbar.rightsFirst")} <strong>♥</strong>{" "}
          {t("navbar.rightsSecond")}
        </p>
      </div>
      <div className="navbar-bottom__switches">
        <button
          onClick={toggleDarkMode}
          className="button"
          aria-label={t("ariaLabel.navBarB2")}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
        <button
          onClick={toggleLang}
          className="button"
          aria-label={
            lang === "pl"
              ? "Przełącz język na angielski"
              : "Switch language to Polish"
          }
        >
          {lang === "pl" ? "EN" : "PL"}
        </button>
      </div>
    </div>
  );
}