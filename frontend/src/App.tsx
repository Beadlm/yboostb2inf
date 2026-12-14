import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";

function CreateClubPlaceholder() {
  return (
    <>
      <Navbar />
      <main className="create-main">
        <div className="create-card">
          <span className="create-icon"><Sparkles size={22} /></span>
          <span className="eyebrow eyebrow-muted">BIENTÔT DISPONIBLE</span>
          <h1>Votre club est<br />au bon endroit.</h1>
          <p>
            Le formulaire de création arrive bientôt. En attendant, découvrez
            tout ce que ClubSite prépare pour votre club.
          </p>
          <div className="create-actions">
            <a className="button button-primary" href="/#fonctionnalites">
              Découvrir ClubSite <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href="/"><ArrowLeft size={15} /> Retour à l’accueil</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/login") {
    return <Login />;
  }

  if (path === "/create-club") {
    return <CreateClubPlaceholder />;
  }

  return <Home />;
}
