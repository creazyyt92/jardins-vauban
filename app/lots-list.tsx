"use client";

import { useState } from "react";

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

export default function LotsList({ lots }: { lots: Lot[] }) {
  const [typeChoisi, setTypeChoisi] = useState("Tous");

  const lotsFiltres =
    typeChoisi === "Tous"
      ? lots
      : lots.filter((lot) => lot.fields.Type === typeChoisi);

  return (
    <>
      <label className="mb-6 flex items-center gap-3">
        <span>Type de bien :</span>
        <select
          className="rounded border p-2"
          value={typeChoisi}
          onChange={(event) => setTypeChoisi(event.target.value)}
        >
          <option value="Tous">Tous les types</option>
          <option value="T2">T2</option>
          <option value="T3">T3</option>
          <option value="T4">T4</option>
        </select>
      </label>

      {lotsFiltres.length === 0 ? (
        <p>Aucun lot pour ce type.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lotsFiltres.map((lot) => (
            <li key={lot.id} className="rounded-lg border p-4">
              <h2 className="text-xl font-semibold">
                {lot.fields.Nom ?? "Lot sans nom"}
              </h2>
              <p>Type : {lot.fields.Type ?? "—"}</p>
              <p>Surface : {lot.fields.Surface ?? "—"} m²</p>
              <p>Étage : {lot.fields.Etage ?? "—"}</p>
              <p>Prix : {lot.fields.Prix ?? "—"} €</p>
              <p>Statut : {lot.fields.Statut ?? "—"}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
