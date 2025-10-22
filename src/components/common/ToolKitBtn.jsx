import "../../css/common/ToolKitBtn.css";

export default function ToolKitBtn({
  ariaLabel,
  text,
  children,
  isHamburger = false,
  isOpen = false,
  toggleMenu
}) {
   if (isHamburger) {
     return (
       <button
         className="titlebar-button hamburger"
         onClick={toggleMenu}
         aria-label={ariaLabel}
       >
         {isOpen ? "x" : "="}
       </button>
     );
   }

  return (
    <button className="titlebar-button">
      {text || children}
    </button>
  );
}