import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-prompt">~/</span>alex-vu
          <span className="logo-accent">.dev</span>
        </a>

        <button
          className="mobile-menu-button"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#riffalong" onClick={closeMenu}>RiffAlong</a>
          <a href="#music" onClick={closeMenu}>Guitar Studio</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
