
import { useEffect, useState } from "react";
import "./App.css";

const domaines = [
  {
    numero: "01",
    titre: "Télécommunication",
    type: "telecom",
    description: "Découvrez notre domaine d'activité en télécommunication."
  },
  {
    numero: "02",
    titre: "Électricité",
    type: "electricite",
    description: "Découvrez notre domaine d'activité en électricité."
  },
  {
    numero: "03",
    titre: "Réseaux",
    type: "reseaux",
    description: "Découvrez notre domaine d'activité en réseaux."
  },
  {
    numero: "04",
    titre: "Maintenance",
    type: "maintenance",
    description: "Découvrez notre domaine d'activité en maintenance."
  }
];

const prestations = [
  {
    numero: "01",
    titre: "Études, conceptions et réalisations",
    description: "Études, conceptions et réalisations."
  },
  {
    numero: "02",
    titre: "Vente de matériels informatiques",
    description:
      "Vente de matériels informatiques et accessoires bureautiques."
  }
];

function Illustration({ type }) {
  const dessins = {
    telecom: (
      <>
        <path d="M100 48 L100 160" />
        <path d="M72 160 H128" />
        <path d="M85 160 L100 48 L115 160" />
        <path d="M88 82 H112 M84 105 H116 M80 130 H120" />
        <path d="M72 55 Q100 25 128 55" />
        <path d="M55 35 Q100 -5 145 35" />
        <path d="M45 15 Q100 -35 155 15" />
        <circle cx="100" cy="48" r="5" />
      </>
    ),
    electricite: (
      <>
        <path d="M112 25 L58 105 H96 L82 165 L143 78 H104 Z" />
        <circle cx="100" cy="95" r="75" />
      </>
    ),
    reseaux: (
      <>
        <rect x="75" y="25" width="50" height="35" rx="7" />
        <rect x="25" y="135" width="50" height="35" rx="7" />
        <rect x="125" y="135" width="50" height="35" rx="7" />
        <path d="M100 60 V95 L50 135 M100 95 L150 135" />
        <circle cx="100" cy="95" r="8" />
        <path d="M87 42 H113 M87 50 H113" />
        <path d="M37 152 H63 M137 152 H163" />
      </>
    ),
    maintenance: (
      <>
        <path d="M125 35 A35 35 0 0 0 83 78 L35 126 A17 17 0 0 0 59 150 L107 102 A35 35 0 0 0 150 60 L128 82 L105 59 Z" />
        <circle cx="47" cy="138" r="5" />
      </>
    )
  };

  return (
    <svg
      className="illustration-svg"
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dessins[type]}
    </svg>
  );
}

function IllustrationMateriel() {
  return (
    <svg
      className="illustration-materiel-svg"
      viewBox="0 0 420 320"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="75" y="35" width="270" height="175" rx="13" />
      <rect x="91" y="51" width="238" height="140" rx="5" />
      <path d="M45 230 H375 L350 260 H70 Z" />
      <path d="M165 210 V230 M255 210 V230" />
      <rect x="145" y="270" width="130" height="12" rx="6" />
      <rect x="285" y="75" width="48" height="95" rx="7" />
      <circle cx="309" cy="155" r="4" />
      <path d="M105 90 H235 M105 112 H210 M105 134 H190" />
      <circle cx="260" cy="110" r="18" />
    </svg>
  );
}

function App() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [afficheErreur, setAfficheErreur] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".apparition");

    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (entree.isIntersecting) {
            entree.target.classList.add("visible");
            observateur.unobserve(entree.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observateur.observe(element));

    return () => observateur.disconnect();
  }, []);

  const fermerMenu = () => setMenuOuvert(false);

  return (
    <div className="site">
      <div className="barre-haute">
        <span>TECHNOLOGIES & SERVICES</span>

        <div className="barre-haute-infos">
          <span>⌖ Carrefour Coônut, Logoté, Lomé – TOGO</span>
          <a href="https://wa.me/22890934750">90 93 47 50</a>
          <a href="https://wa.me/22898448097">98 44 80 97</a>
        </div>
      </div>

      <header className="entete">
        <a href="#accueil" className="identite">
          <span className="logo-marque">S<span>T</span></span>
          <span className="identite-texte">
            <strong>SAMTU TECH</strong>
            <small>TECHNOLOGIES & SERVICES</small>
          </span>
        </a>

        <button
          className="bouton-menu"
          onClick={() => setMenuOuvert(!menuOuvert)}
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={menuOuvert}
        >
          <span></span>
          <span></span>
        </button>

        <nav className={menuOuvert ? "navigation ouverte" : "navigation"}>
          <a href="#accueil" onClick={fermerMenu}>Accueil</a>
          <a href="#domaines" onClick={fermerMenu}>Nos domaines</a>
          <a href="#prestations" onClick={fermerMenu}>Prestations</a>
          <a href="#formation" onClick={fermerMenu}>Notre affiche</a>
          <a href="#contact" onClick={fermerMenu} className="nav-contact">
            Contact <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-fond-grille"></div>

          <div className="hero-contenu">
            <div className="surtitre apparition">
              <span className="point-anime"></span>
              VOTRE PARTENAIRE TECHNOLOGIQUE À LOMÉ
            </div>

            <div className="hero-marque apparition">
              <div className="hero-logo" aria-label="Logo ST">
                S<span>T</span>
              </div>

              <div className="hero-marque-texte">
                <h1 className="samtu-machine" aria-label="SAMTU TECH">
                  {"SAMTU TECH".split("").map((lettre, index) => (
                    <span key={index} style={{ "--i": index }}>
                      {lettre === " " ? "\u00A0" : lettre}
                    </span>
                  ))}
                </h1>

                <p className="hero-slogan">
                  Construire aujourd'hui le monde connecté.
                </p>
              </div>
            </div>

            <p className="hero-description apparition">
              SAMTU TECH présente ses domaines d'activité :
              télécommunication, électricité, réseaux et maintenance.
              Découvrez également ses prestations.
            </p>

            <div className="hero-actions apparition">
              <a href="#domaines" className="bouton bouton-principal">
                Explorer nos domaines <span>↗</span>
              </a>
              <a href="#contact" className="lien-simple">
                Nous contacter <span>↓</span>
              </a>
            </div>
          </div>

          <div className="hero-visuel apparition">
            <div className="hero-cercle hero-cercle-un"></div>
            <div className="hero-cercle hero-cercle-deux"></div>
            <div className="hero-cercle hero-cercle-trois"></div>

            <div className="hero-embleme">
              <strong>ST</strong>
              <small>SAMTU TECH</small>
            </div>

            <span className="hero-etiquette etiquette-haut">INNOVATION</span>
            <span className="hero-etiquette etiquette-bas">
              TECHNOLOGIES & SERVICES
            </span>
          </div>

          <div className="hero-bas">
            <span>01 — SAMTU TECH</span>
            <span>TECHNOLOGIES · SERVICES · RÉALISATIONS</span>
          </div>
        </section>

        <section className="bandeau">
          <div className="bandeau-interieur">
            <span>TÉLÉCOMMUNICATION</span>
            <span>ÉLECTRICITÉ</span>
            <span>RÉSEAUX</span>
            <span>MAINTENANCE</span>
            <span>SAMTU TECH</span>
          </div>
        </section>

        <section className="section domaines-section" id="domaines">
          <div className="section-entete apparition">
            <div>
              <span className="petit-titre">01 / NOS DOMAINES</span>
              <h2>
                Quatre domaines.
                <br />
                <em>Une même ambition.</em>
              </h2>
            </div>
            <p>
              Découvrez les quatre domaines d'activité
              présentés par SAMTU TECH.
            </p>
          </div>

          <div className="domaines-grille">
            {domaines.map((domaine) => (
              <article
                className="domaine-carte apparition"
                key={domaine.numero}
              >
                <div className={`domaine-image domaine-${domaine.type}`}>
                  <Illustration type={domaine.type} />
                  <span className="domaine-numero">{domaine.numero}</span>
                </div>

                <div className="domaine-infos">
                  <h3>{domaine.titre}</h3>
                  <p>{domaine.description}</p>
                  <span className="domaine-decor">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section prestations-section" id="prestations">
          <div className="prestation-intro apparition">
            <span className="petit-titre">02 / NOS PRESTATIONS</span>
            <h2>
              Des idées
              <br />
              <em>aux réalisations.</em>
            </h2>
            <p>
              Retrouvez les prestations communiquées
              par SAMTU TECH.
            </p>
            <a href="#contact" className="bouton bouton-clair">
              Parlons de votre besoin <span>↗</span>
            </a>
          </div>

          <div className="prestations-liste">
            {prestations.map((prestation) => (
              <article
                className="prestation-ligne apparition"
                key={prestation.numero}
              >
                <span className="prestation-numero">{prestation.numero}</span>
                <div>
                  <h3>{prestation.titre}</h3>
                  <p>{prestation.description}</p>
                </div>
                <span className="fleche-prestation">↗</span>
              </article>
            ))}

            <div className="note-prestation apparition">
              SAMTU TECH — Technologies & Services.
            </div>
          </div>
        </section>

        <section className="section materiel-section">
          <div className="materiel-visuel apparition">
            <div className="materiel-photo">
              <IllustrationMateriel />
              <div className="materiel-legende">
                INFORMATIQUE & BUREAUTIQUE
              </div>
            </div>
          </div>

          <div className="materiel-texte apparition">
            <span className="petit-titre">03 / MATÉRIELS & ACCESSOIRES</span>
            <h2>
              L'univers
              <br />
              <em>informatique.</em>
            </h2>
            <p>
              SAMTU TECH présente la vente de matériels
              informatiques et d'accessoires bureautiques.
            </p>
            <a href="#contact" className="lien-simple sombre">
              Se renseigner <span>↗</span>
            </a>
          </div>
        </section>

        <section className="section affiche-section" id="formation">
          <div className="section-entete apparition">
            <div>
              <span className="petit-titre">04 / PRÉSENTATION</span>
              <h2>
                Découvrez
                <br />
                <em>SAMTU TECH.</em>
              </h2>
            </div>
            <p>
              Retrouvez notre affiche de présentation
              et les informations de l'entreprise.
            </p>
          </div>

          <div className="affiche-cadre apparition">
            {afficheErreur ? (
              <div className="affiche-introuvable">
                <strong>Affiche SAMTU TECH introuvable</strong>
                <p>
                  Vérifiez que le fichier image est bien présent
                  dans le dossier public/images.
                </p>
              </div>
            ) : (
              <img
                src="/images/samtu-tech-affiche-officielle.png"
                alt="Affiche officielle de SAMTU TECH"
                onError={() => setAfficheErreur(true)}
              />
            )}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-fond"></div>

          <div className="contact-contenu apparition">
            <span className="petit-titre clair">05 / CONTACT</span>
            <h2>
              Un projet ?
              <br />
              <em>Échangeons.</em>
            </h2>
            <p>
              Pour toute demande d'information,
              contactez SAMTU TECH par téléphone ou WhatsApp.
            </p>

            <div className="contacts">
              <a href="https://wa.me/22890934750">
                <span className="contact-icone">☎</span>
                <span>
                  <small>TÉLÉPHONE / WHATSAPP</small>
                  <strong>90 93 47 50</strong>
                </span>
                <b>↗</b>
              </a>

              <a href="https://wa.me/22898448097">
                <span className="contact-icone">☎</span>
                <span>
                  <small>TÉLÉPHONE / WHATSAPP</small>
                  <strong>98 44 80 97</strong>
                </span>
                <b>↗</b>
              </a>
            </div>

            <div className="contact-localisation">
              <span>⌖</span>
              Carrefour Coônut, Logoté, Lomé – TOGO
            </div>
          </div>

          <div className="contact-decor">
            SAMTU
            <br />
            TECH
          </div>
        </section>
      </main>

      <footer className="pied-page">
        <a className="identite identite-pied" href="#accueil">
          <span className="logo-marque">S<span>T</span></span>
          <span className="identite-texte">
            <strong>SAMTU TECH</strong>
            <small>TECHNOLOGIES & SERVICES</small>
          </span>
        </a>

        <span className="copyright">
          © {new Date().getFullYear()} SAMTU TECH.
          Tous droits réservés.
        </span>

        <a href="#accueil" className="retour-haut">
          Retour en haut ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
