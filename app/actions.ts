"use server";

export type ContactResult = { ok: boolean; message: string };

// Envoie la demande du formulaire à contact@<Domain> via l'API Resend.
// Variables d'environnement requises : RESEND_API_KEY et Domain (domaine vérifié chez Resend).
export async function sendContact(formData: FormData): Promise<ContactResult> {
  const text = (name: string, max: number) => String(formData.get(name) ?? "").trim().slice(0, max);
  // Champs repris dans l'objet de l'e-mail : une seule ligne.
  const line = (name: string, max: number) => text(name, max).replace(/\s+/g, " ");

  const nom = line("nom", 100);
  const entreprise = line("entreprise", 150);
  const email = text("email", 254);
  const message = text("message", 5000);

  if (!nom || !/^[^@\s<>,;"]+@[^@\s<>,;"]+\.[^@\s<>,;"]+$/.test(email)) {
    return { ok: false, message: "Merci d'indiquer votre nom et une adresse e-mail valide." };
  }

  const success = { ok: true, message: `Merci ${nom}. Votre message est bien envoyé, nous revenons vers vous rapidement.` };

  // Champ piège invisible : seul un robot le remplit. On répond comme si tout allait bien.
  if (text("site_web", 1)) return success;

  const failure = {
    ok: false,
    message: "L'envoi a échoué. Réessayez dans un instant ou écrivez-nous à contact@cambium-labs.fr.",
  };

  const { RESEND_API_KEY: key, Domain: domain } = process.env;
  if (!key || !domain) {
    console.error("Contact : RESEND_API_KEY ou Domain manquant dans l'environnement.");
    return failure;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `Site Cambium Labs <site@${domain}>`,
        to: [`contact@${domain}`],
        reply_to: email,
        subject: `Demande de contact : ${nom}${entreprise ? ` (${entreprise})` : ""}`,
        text: [
          `Nom : ${nom}`,
          `Entreprise : ${entreprise || "non renseignée"}`,
          `E-mail : ${email}`,
          "",
          message || "(pas de message)",
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact : refus de Resend", res.status, await res.text());
      return failure;
    }
    return success;
  } catch (error) {
    console.error("Contact : Resend injoignable", error);
    return failure;
  }
}
