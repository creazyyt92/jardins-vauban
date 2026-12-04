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
    <section className="mt-12 max-w-xl">
      <h2 className="mb-4 text-2xl font-bold">Être recontacté</h2>

      <form onSubmit={handleSubmit} className="grid gap-3">
        <input className="rounded border p-2" name="nom" placeholder="Nom" required />
        <input
          className="rounded border p-2"
          name="email"
          type="email"
          placeholder="Email"
          required
        />

        <select className="rounded border p-2" name="lotId" required defaultValue="">
          <option value="" disabled>Choisir un lot</option>
          {lots.map((lot) => (
            <option key={lot.id} value={lot.id}>
              {lot.fields.Nom ?? "Lot"} — {lot.fields.Type ?? "Type non précisé"}
            </option>
          ))}
        </select>

        <textarea
          className="rounded border p-2"
          name="message"
          placeholder="Message (facultatif)"
          rows={4}
        />

        <p className="text-sm text-gray-600">
          Vos informations seront utilisées uniquement pour répondre à votre demande.
        </p>

        <button
          className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-50"
          disabled={envoi}
        >
          {envoi ? "Envoi…" : "Envoyer"}
        </button>
        {message && <p role="status">{message}</p>}
      </form>
    </section>
  );
}
