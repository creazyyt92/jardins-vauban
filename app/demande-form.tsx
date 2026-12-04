"use client";

import { useState, type FormEvent } from "react";

type Lot = {
  id: string;
  fields: {
    Nom?: string;
    Type?: string;
  };
};

export default function DemandeForm({ lots }: { lots: Lot[] }) {
  const [message, setMessage] = useState("");
  const [envoi, setEnvoi] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    setEnvoi(true);
    setMessage("");

    try {
      const response = await fetch("/api/demande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: form.get("nom"),
          email: form.get("email"),
          lotId: form.get("lotId"),
          message: form.get("message"),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error ?? "Une erreur est survenue.");
      } else {
        formElement.reset();
        setMessage("Demande envoyée.");
      }
    } catch {
      setMessage("Impossible de contacter le serveur.");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <section className="contact-form-section">
      <h2>Demande de renseignement</h2>
      <p className="form-intro">
        Remplissez ce formulaire pour que l’équipe commerciale puisse vous
        recontacter.
      </p>

      <form onSubmit={handleSubmit} className="contact-form">
        <label className="form-label">
          Nom
          <input
            className="form-control"
            name="nom"
            required
          />
        </label>
        <label className="form-label">
          Adresse e-mail
          <input
            className="form-control"
            name="email"
            type="email"
            required
          />
        </label>
        <label className="form-label">
          Lot concerné
          <select
            className="form-control"
            name="lotId"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Choisir un lot
            </option>
            {lots.map((lot) => (
              <option key={lot.id} value={lot.id}>
                {lot.fields.Nom ?? "Lot"} —{" "}
                {lot.fields.Type ?? "Type non précisé"}
              </option>
            ))}
          </select>
        </label>
        <label className="form-label">
          Message (facultatif)
          <textarea
            className="form-control message-input"
            name="message"
            rows={4}
          />
        </label>
        <p className="privacy-note">
          Vos informations seront utilisées uniquement pour répondre à votre
          demande.
        </p>
        <button
          className="submit-button"
          disabled={envoi}
        >
          {envoi ? "Envoi…" : "Envoyer"}
        </button>
        {message && (
          <p role="status" className="form-message">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
