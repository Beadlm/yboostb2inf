import { ArrowLeft, ArrowUpRight, LockKeyhole, Mail } from "lucide-react";
import { FormEvent } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function Login() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <>
      <Navbar />
      <main className="login-main">
        <div className="login-card">
          <a className="back-link" href="/"><ArrowLeft size={15} /> Retour à l’accueil</a>
          <span className="login-mark"><LockKeyhole size={21} /></span>
          <span className="eyebrow eyebrow-muted">RAVI DE VOUS REVOIR</span>
          <h1>Connectez-vous<br />à votre espace.</h1>
          <p className="login-lead">Retrouvez le site et les actualités de votre club.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Adresse e-mail</label>
            <div className="input-wrap">
              <Mail size={17} />
              <input autoComplete="email" id="email" name="email" placeholder="vous@monclub.fr" required type="email" />
            </div>
            <label htmlFor="password">Mot de passe</label>
            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input autoComplete="current-password" id="password" name="password" placeholder="Votre mot de passe" required type="password" />
            </div>
            <button className="button button-primary login-submit" type="submit">
              Se connecter <ArrowUpRight size={17} />
            </button>
          </form>
          <p className="login-signup">Pas encore de site pour votre club ? <a href="/create-club">Créer mon site</a></p>
          <span className="login-note">La connexion sera disponible prochainement.</span>
        </div>
      </main>
      <Footer />
    </>
  );
}
