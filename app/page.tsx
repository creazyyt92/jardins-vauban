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

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Les Jardins de Vauban</h1>
      <LotsList lots={lots} />
      <DemandeForm lots={lots} />
    </main>
  );
}
