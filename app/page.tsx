import Image from "next/image";
import LotsList from "./lots-list";
import DemandeForm from "./demande-form";

type Lot = {
  id: string;
  fields: {
    Nom?: string;
    Type?: string;
    Surface?: number;
    Etage?: number;
    Prix?: number;
    Statut?: string;
    Photos?: { url: string; filename?: string }[];
  };
};

export default async function Home() {
  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!token || !baseId) {
    return <main className="p-8">Variables Airtable manquantes.</main>;
  }

  const response = await fetch(
    `https://api.airtable.com/v0/${baseId}/Lots`,
    {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    console.error("Erreur Airtable :", response.status);
    return <main className="p-8">Impossible de charger les lots.</main>;
  }

  const data: { records?: Lot[] } = await response.json();
  const lots = data.records ?? [];
  const lotEnAvant = lots.find((lot) => lot.fields.Photos?.[0]);
  const photoEnAvant = lotEnAvant?.fields.Photos?.[0];

  return (
    <main className="site-main">
      <nav className="site-nav" aria-label="Navigation principale">
        <a className="site-brand" href="#accueil">
          <Image
            src="/favicon.ico"
            alt=""
            width={42}
            height={42}
            unoptimized
            className="brand-mark"
          />
          <span>
            <strong>Les Jardins de Vauban</strong>
            <small>Résidence à Bordeaux</small>
          </span>
        </a>
        <div className="site-nav-links">
          <a href="#accueil">Le programme</a>
          <a href="#lots">Les logements</a>
          <a className="nav-contact" href="#contact">Nous contacter</a>
        </div>
      </nav>

      <header className="site-header">
        <div className="hero-copy" id="accueil">
          <p className="eyebrow">NOUVEAU PROGRAMME · BORDEAUX</p>
          <h1 className="page-title">
            Un nouveau cadre de vie,
            <span> au cœur de Bordeaux.</span>
          </h1>
          <p className="intro">
            Découvrez les logements des Jardins de Vauban et trouvez celui qui
            vous correspond.
          </p>
          <a className="hero-button" href="#lots">Découvrir les logements <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-visual">
          {photoEnAvant ? (
            <Image
              src={photoEnAvant.url}
              alt={`Aperçu du logement ${lotEnAvant?.fields.Nom ?? ""}`}
              fill
              sizes="(max-width: 640px) 100vw, 40vw"
              unoptimized
              className="hero-image"
            />
          ) : (
            <div className="hero-visual-placeholder" />
          )}
          <div className="hero-aside" aria-label={`${lots.length} logements référencés`}>
            <span className="hero-aside-number">{lots.length}</span>
            <span>logements à découvrir</span>
            <span className="hero-aside-location">Bordeaux · Gironde</span>
          </div>
        </div>
      </header>

      <section id="lots" className="lot-section">
        <div className="section-heading">
          <h2>Les lots</h2>
          <p>{lots.length} lots au total</p>
        </div>
        <LotsList lots={lots} />
      </section>

      <section id="contact" className="contact-section">
        <DemandeForm lots={lots} />
      </section>

      <footer className="site-footer">
        Les Jardins de Vauban · Bordeaux
      </footer>
    </main>
  );
}
