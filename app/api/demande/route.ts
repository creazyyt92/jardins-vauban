import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nom = typeof body.nom === "string" ? body.nom.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const lotId = typeof body.lotId === "string" ? body.lotId.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!nom || !email || !lotId) {
      return NextResponse.json(
        { error: "Nom, email et lot souhaité sont obligatoires." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Adresse email invalide." },
        { status: 400 }
      );
    }

    const token = process.env.AIRTABLE_TOKEN;
    const baseId = process.env.AIRTABLE_BASE_ID;

    if (!token || !baseId) {
      return NextResponse.json(
        { error: "Configuration Airtable manquante." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://api.airtable.com/v0/${baseId}/Demandes`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: {
            Nom: nom,
            Email: email,
            "Lot souhaité": [lotId],
            Message: message,
          },
        }),
      }
    );

    if (!response.ok) {
  const detail = await response.text();
  console.error("Erreur Airtable :", response.status, detail);

  return NextResponse.json(
    { error: "Impossible d’enregistrer la demande." },
    { status: 502 }
  );
}


    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}
