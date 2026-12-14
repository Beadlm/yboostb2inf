import { ArrowLeft, ArrowUpRight, LockKeyhole, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";

function CreateClubForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />
      <main className="create-main">
        <div className="create-card create-form-card">
          <a className="back-link" href="/"><ArrowLeft size={15} /> Retour à l’accueil</a>
          <span className="create-icon"><Sparkles size={22} /></span>
          <span className="eyebrow eyebrow-muted">VOTRE SITE COMMENCE ICI</span>
          <h1>Parlons de<br />votre club.</h1>
          <p className="create-form-intro">
            Quelques informations suffisent pour préparer votre site.
          </p>
          <form className="create-form" onSubmit={handleSubmit}>
            <label htmlFor="club-name">Nom du club</label>
            <input
              autoComplete="organization"
              id="club-name"
              maxLength={100}
              name="clubName"
              placeholder="Ex. Club sportif des Rives"
              required
            />

            <label htmlFor="club-sport">Sport principal</label>
            <select defaultValue="" id="club-sport" name="sport" required>
              <option disabled value="">Choisir un sport</option>
              <option value="football">Football</option>
              <option value="basketball">Basketball</option>
              <option value="rugby">Rugby</option>
              <option value="volleyball">Volleyball</option>
              <option value="tennis">Tennis</option>
              <option value="athletisme">Athlétisme</option>
              <option value="natation">Natation</option>
              <option value="autre">Autre</option>
            </select>

            <label htmlFor="club-email">Adresse e-mail de contact</label>
            <input
              autoComplete="email"
              id="club-email"
              name="email"
              placeholder="contact@monclub.fr"
              required
              type="email"
            />

            <label htmlFor="club-description">Quelques mots sur votre club <span>(facultatif)</span></label>
            <textarea
              id="club-description"
              maxLength={500}
              name="description"
              placeholder="Ses activités, ce qui le rend unique..."
              rows={3}
            />

            <button className="button button-primary create-submit" type="submit">
              Continuer <ArrowUpRight size={17} />
            </button>
          </form>
          {submitted && (
            <p className="create-feedback" aria-live="polite">
              Merci ! Le formulaire est prêt. L’envoi sera activé lorsque l’API sera disponible.
            </p>
          )}
          <p className="create-privacy"><LockKeyhole size={13} /> Vos informations ne sont pas envoyées ni enregistrées.</p>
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
    return <CreateClubForm />;
  }

  return <Home />;
}
