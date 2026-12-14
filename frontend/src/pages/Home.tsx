import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  Mail,
  Palette,
  PanelsTopLeft,
  PenLine,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const features = [
  {
    icon: PanelsTopLeft,
    number: "01",
    title: "Un site à votre image",
    description:
      "Choisissez un modèle clair et professionnel, pensé pour la vie de votre club.",
  },
  {
    icon: Palette,
    number: "02",
    title: "Vos couleurs, votre identité",
    description:
      "Ajoutez votre logo, vos couleurs et vos photos. Votre site vous ressemble vraiment.",
  },
  {
    icon: PenLine,
    number: "03",
    title: "Vos nouvelles au même endroit",
    description:
      "Partagez les actualités, les résultats et les moments importants de la saison.",
  },
  {
    icon: CalendarDays,
    number: "04",
    title: "Les rendez-vous du club",
    description:
      "Rendez entraînements, rencontres et événements faciles à retrouver.",
  },
  {
    icon: UsersRound,
    number: "05",
    title: "Vos équipes mises en valeur",
    description:
      "Présentez vos équipes, vos activités et celles et ceux qui font vivre le club.",
  },
  {
    icon: Mail,
    number: "06",
    title: "Un club plus facile à joindre",
    description:
      "Aidez futurs adhérents, familles et partenaires à prendre contact avec vous.",
  },
];

const steps = [
  {
    number: "01",
    title: "Parlez-nous de votre club",
    description: "Son nom, son sport, ses couleurs et ce qui le rend unique.",
  },
  {
    number: "02",
    title: "Choisissez votre style",
    description: "Partez d’un modèle et personnalisez-le à votre façon.",
  },
  {
    number: "03",
    title: "Partagez votre site",
    description: "Votre club a enfin un endroit à lui, prêt à être partagé.",
  },
];

function SitePreview() {
  return (
    <div className="preview-wrap" aria-label="Aperçu d'un site de club">
      <div className="preview-float preview-float-top">
        <span className="float-icon"><Check size={15} /></span>
        <span><strong>Votre club,</strong><br />bien présenté</span>
      </div>
      <div className="site-preview">
        <div className="preview-toolbar">
          <div className="window-dots"><i /><i /><i /></div>
          <span>monclub.clubsite.fr</span>
          <span className="preview-toolbar-icon"><ArrowUpRight size={13} /></span>
        </div>
        <div className="preview-page">
          <div className="preview-site-nav">
            <span className="preview-emblem">R</span>
            <strong>RIVE GAUCHE <small>ATHLÉTISME</small></strong>
            <span className="preview-links">Le club&nbsp;&nbsp;&nbsp; Actualités&nbsp;&nbsp;&nbsp; Contact</span>
            <span className="preview-menu-dots">•••</span>
          </div>
          <div className="preview-hero">
            <div className="preview-copy">
              <span className="preview-eyebrow">ENSEMBLE, EN MOUVEMENT</span>
              <h2>Courir plus loin.<br />Grandir ensemble.</h2>
              <p>Un club, mille façons de se dépasser.</p>
              <span className="preview-cta">Découvrir le club <ArrowRight size={12} /></span>
            </div>
            <div className="runner-shape" aria-hidden="true">
              <div className="runner-orbit" />
              <div className="runner-person"><span /><i /><b /></div>
              <span className="runner-track runner-track-one" />
              <span className="runner-track runner-track-two" />
              <span className="runner-track runner-track-three" />
            </div>
            <span className="preview-sun" />
          </div>
          <div className="preview-content-row">
            <div><span className="preview-mini-label">DEPUIS 1987</span><strong>Un club pour tous</strong></div>
            <div><span className="preview-mini-label">CETTE SEMAINE</span><strong>3 rendez-vous à venir</strong></div>
            <div className="preview-small-arrow"><ArrowUpRight size={15} /></div>
          </div>
        </div>
      </div>
      <div className="preview-float preview-float-bottom">
        <div className="avatar-stack" aria-hidden="true"><i>J</i><i>M</i><i>A</i><span>+</span></div>
        <span><strong>À votre image</strong><br />et celle de vos membres</span>
      </div>
      <span className="preview-sparkle sparkle-one">✳</span>
      <span className="preview-sparkle sparkle-two">✳</span>
    </div>
  );
}

function TemplatePreview({ variant, title, description }: {
  variant: string;
  title: string;
  description: string;
}) {
  return (
    <a className="template-card" href="/create-club">
      <div className={`template-art ${variant}`}>
        <div className="template-browser">
          <div className="template-browser-top"><i /><i /><i /><span>monclub.clubsite.fr</span></div>
          <div className="template-browser-content">
            <div className="template-topline"><b /><span /><span /></div>
            <div className="template-block">
              <div className="template-heading" />
              <div className="template-copy" />
              <div className="template-copy short" />
              <div className="template-button" />
            </div>
            <div className="template-photo"><span /></div>
          </div>
          <div className="template-bottomline"><i /><i /><i /></div>
        </div>
      </div>
      <div className="template-details">
        <div><h3>{title}</h3><p>{description}</p></div>
        <span className="template-arrow"><ArrowUpRight size={18} /></span>
      </div>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span /> POUR TOUS LES CLUBS, TOUT SIMPLEMENT</div>
              <h1>Votre club mérite<br />son <span>propre site.</span></h1>
              <p className="hero-description">
                Créez un site professionnel pour votre club sportif, sans
                connaissances techniques et sans prise de tête.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="/create-club">
                  Créer mon site <ArrowUpRight size={17} />
                </a>
                <a className="text-link" href="#comment-ca-marche">
                  Comment ça marche <ArrowDown size={15} />
                </a>
              </div>
              <div className="hero-note">
                <ShieldCheck size={16} />
                Simple à créer, facile à faire vivre.
              </div>
            </div>
            <SitePreview />
          </div>
          <div className="hero-bottom container">
            <span>Tout ce qu’il faut pour faire rayonner votre club.</span>
            <a href="#fonctionnalites">Découvrir ClubSite <ChevronRight size={15} /></a>
          </div>
        </section>

        <section className="intro-section section-pad" id="fonctionnalites">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow eyebrow-muted">MOINS DE TEMPS À GÉRER, PLUS DE TEMPS À PARTAGER</span>
                <h2>Le site de votre club,<br />sans le casse-tête.</h2>
              </div>
              <p>
                Votre club a déjà beaucoup à faire. ClubSite s’occupe de rendre
                sa présence en ligne simple, claire et à son image.
              </p>
            </div>
            <div className="feature-grid">
              {features.map(({ icon: Icon, number, title, description }) => (
                <article className="feature-card" key={number}>
                  <div className="feature-topline"><span className="feature-icon"><Icon size={20} /></span><span>{number}</span></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="steps-section section-pad" id="comment-ca-marche">
          <div className="container steps-layout">
            <div className="steps-intro">
              <span className="eyebrow eyebrow-muted">TROIS ÉTAPES, C’EST TOUT</span>
              <h2>Du club au site.<br /><span>Tout simplement.</span></h2>
              <p>Pas besoin d’être développeur, ni d’y consacrer vos soirées. Vous connaissez votre club, on vous aide à le faire connaître.</p>
              <a className="button button-dark" href="/create-club">
                C’est parti <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="steps-list">
              {steps.map((step) => (
                <article className="step-item" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  <ArrowRight className="step-arrow" size={18} />
                </article>
              ))}
              <div className="steps-note"><ShieldCheck size={17} /> Pas de code. Pas de jargon. Juste votre club.</div>
            </div>
          </div>
        </section>

        <section className="templates-section section-pad" id="modeles">
          <div className="container">
            <div className="section-heading template-heading-row">
              <div>
                <span className="eyebrow eyebrow-muted">UN BON DÉPART POUR VOTRE CLUB</span>
                <h2>Un style qui vous ressemble.</h2>
              </div>
              <p>Quelques inspirations pour imaginer le site de demain. Chaque modèle sera personnalisable selon les couleurs et la personnalité de votre club.</p>
            </div>
            <div className="template-grid">
              <TemplatePreview variant="template-blue" title="Le collectif" description="Clair, vivant, rassembleur" />
              <TemplatePreview variant="template-green" title="Le mouvement" description="Dynamique et plein d’énergie" />
              <TemplatePreview variant="template-orange" title="L’essentiel" description="Simple, chaleureux, efficace" />
            </div>
            <div className="template-footnote"><span /> Aperçus d’inspiration — vos vrais modèles arrivent bientôt.</div>
          </div>
        </section>

        <section className="closing-section">
          <div className="container closing-inner">
            <div>
              <span className="eyebrow">LA PROCHAINE BELLE SAISON COMMENCE ICI</span>
              <h2>Et si votre club avait<br />enfin son chez-lui en ligne&nbsp;?</h2>
            </div>
            <a className="button button-light" href="/create-club">
              Créer mon site <ArrowUpRight size={17} />
            </a>
            <span className="closing-decoration" aria-hidden="true">c.</span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
