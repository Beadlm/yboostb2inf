import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-intro">
          <a className="brand brand-footer" href="/" aria-label="ClubSite, accueil">
            <span className="brand-mark" aria-hidden="true">
              c<span>.</span>
            </span>
            <span>clubsite</span>
          </a>
          <p>Le site de votre club. Simplement.</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-label">Découvrir</span>
            <a href="/#fonctionnalites">Fonctionnalités</a>
            <a href="/#modeles">Nos modèles</a>
          </div>
          <div>
            <span className="footer-label">Votre espace</span>
            <a href="/login">Se connecter</a>
            <a href="/create-club">Créer mon site</a>
          </div>
          <a className="footer-contact" href="mailto:bonjour@clubsite.fr">
            Une question ? <ArrowUpRight size={15} />
            <span>bonjour@clubsite.fr</span>
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ClubSite</span>
        <span>Fait pour les clubs qui font vivre le sport.</span>
      </div>
    </footer>
  );
}
