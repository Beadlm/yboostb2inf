import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container nav-container">
        <a className="brand" href="/" aria-label="ClubSite, accueil">
          <span className="brand-mark" aria-hidden="true">
            c<span>.</span>
          </span>
          <span>clubsite</span>
        </a>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`}>
          <a href="/#fonctionnalites" onClick={closeMenu}>
            Fonctionnalités
          </a>
          <a href="/#modeles" onClick={closeMenu}>
            Modèles
          </a>
          <a href="/#comment-ca-marche" onClick={closeMenu}>
            Comment ça marche
          </a>
          <div className="nav-actions">
            <a className="nav-login" href="/login" onClick={closeMenu}>
              Se connecter
            </a>
            <a
              className="button button-small button-dark"
              href="/create-club"
              onClick={closeMenu}
            >
              Créer mon site <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
