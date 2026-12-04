"use client";

import Image from "next/image";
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
    Photos?: { url: string; filename?: string }[];
  };
};

// Une limite vide ne filtre pas; un lot sans valeur ne passe pas une limite.
function respecteIntervalle(
  valeur: number | undefined,
  minimum: string,
  maximum: string
): boolean {
  if (minimum === "" && maximum === "") return true;
  if (valeur === undefined) return false;

  return (
    (minimum === "" || valeur >= Number(minimum)) &&
    (maximum === "" || valeur <= Number(maximum))
  );
}

export default function LotsList({ lots }: { lots: Lot[] }) {
  const [typeChoisi, setTypeChoisi] = useState("Tous");
  const [disponiblesSeulement, setDisponiblesSeulement] = useState(false);
  const [prixMin, setPrixMin] = useState("");
  const [prixMax, setPrixMax] = useState("");
  const [surfaceMin, setSurfaceMin] = useState("");
  const [surfaceMax, setSurfaceMax] = useState("");
  const [etageChoisi, setEtageChoisi] = useState("");

  const lotsFiltres = lots.filter((lot) => {
    const bonType =
      typeChoisi === "Tous" || lot.fields.Type === typeChoisi;

    const estDisponible =
      !disponiblesSeulement || lot.fields.Statut === "Disponible";

    const bonPrix = respecteIntervalle(lot.fields.Prix, prixMin, prixMax);
    const bonneSurface = respecteIntervalle(
      lot.fields.Surface,
      surfaceMin,
      surfaceMax
    );

    const bonEtage =
      etageChoisi === "" ||
      lot.fields.Etage === Number(etageChoisi);

    return bonType && estDisponible && bonPrix && bonneSurface && bonEtage;
  });

  return (
    <div>
      <div className="lot-filters">
        <label className="filter-field">
          Type
          <select
            className="form-control"
            value={typeChoisi}
            onChange={(event) => setTypeChoisi(event.target.value)}
          >
            <option value="Tous">Tous les types</option>
            <option value="T2">T2</option>
            <option value="T3">T3</option>
            <option value="T4">T4</option>
          </select>
        </label>
        <label className="filter-field">
          Prix min (€)
          <input
            className="form-control"
            type="number"
            min="0"
            value={prixMin}
            onChange={(event) => setPrixMin(event.target.value)}
          />
        </label>
        <label className="filter-field">
          Prix max (€)
          <input
            className="form-control"
            type="number"
            min="0"
            value={prixMax}
            onChange={(event) => setPrixMax(event.target.value)}
          />
        </label>
        <label className="filter-field">
          Surface min (m²)
          <input
            className="form-control"
            type="number"
            min="0"
            step="any"
            value={surfaceMin}
            onChange={(event) => setSurfaceMin(event.target.value)}
          />
        </label>
        <label className="filter-field">
          Surface max (m²)
          <input
            className="form-control"
            type="number"
            min="0"
            step="any"
            value={surfaceMax}
            onChange={(event) => setSurfaceMax(event.target.value)}
          />
        </label>
        <label className="filter-field">
          Étage
          <input
            className="form-control"
            type="number"
            step="1"
            value={etageChoisi}
            onChange={(event) => setEtageChoisi(event.target.value)}
          />
        </label>
      </div>

      <label className="available-filter">
        <input
          type="checkbox"
          checked={disponiblesSeulement}
          onChange={(event) => setDisponiblesSeulement(event.target.checked)}
        />
        Disponibles seulement
      </label>

      <p className="lot-count">
        {lotsFiltres.length} lot{lotsFiltres.length > 1 ? "s" : ""} affiché
        {lotsFiltres.length > 1 ? "s" : ""} sur {lots.length}
      </p>

      {lotsFiltres.length === 0 ? (
        <p className="empty-message">
          Aucun lot ne correspond à ces filtres.
        </p>
      ) : (
        <ul className="lot-list">
          {lotsFiltres.map((lot) => {
            const photo = lot.fields.Photos?.[0];

            return (
              <li key={lot.id} className="lot-card">
                <div className="lot-photo">
                  {photo ? (
                    <Image
                      src={photo.url}
                      alt={`Photo de ${lot.fields.Nom ?? "ce logement"}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      unoptimized
                      className="lot-photo-image"
                    />
                  ) : (
                    <span>Photo à venir</span>
                  )}
                </div>
                <div className="lot-card-content">
                  <div className="lot-card-heading">
                    <div>
                      <h3>{lot.fields.Nom ?? "Lot sans nom"}</h3>
                      <p>{lot.fields.Type ?? "Type non précisé"}</p>
                    </div>
                    <span className="lot-status">
                      {lot.fields.Statut ?? "Statut non précisé"}
                    </span>
                  </div>
                  <dl className="lot-details">
                    <div>
                      <dt>Surface</dt>
                      <dd>{lot.fields.Surface ?? "—"} m²</dd>
                    </div>
                    <div>
                      <dt>Étage</dt>
                      <dd>{lot.fields.Etage ?? "—"}</dd>
                    </div>
                    <div>
                      <dt>Prix</dt>
                      <dd>
                        {lot.fields.Prix
                          ? `${lot.fields.Prix.toLocaleString("fr-FR")} €`
                          : "—"}
                      </dd>
                    </div>
                    <div>
                      <dt>Type</dt>
                      <dd>{lot.fields.Type ?? "—"}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
