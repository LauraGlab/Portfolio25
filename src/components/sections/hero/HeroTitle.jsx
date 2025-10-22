import { useState, useEffect } from "react";
import { useLanguage } from "../../../context/LanguageContext.jsx";
import "../../../css/sections/hero/HeroTitle.css";

export default function HeroTitle() {
  const { t } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 480);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const titles = isMobile
    ? ["Laura Głąb"]
    : t("hero.titles").map((title) => `Laura Głąb - ${title}`);

  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const speed = 100;
    let timeout;
    const fullText = titles[currentTextIndex];

    if (!isDeleting && charIndex < fullText.length) {
      timeout = setTimeout(() => {
        setDisplayedText(fullText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, speed);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(fullText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, speed);
    } else if (!isDeleting && charIndex === fullText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentTextIndex, titles]);

  return (
    <h1 className="hero__title" aria-hidden="true">
      {displayedText}
      <span className="cursor">|</span>
    </h1>
  );
}