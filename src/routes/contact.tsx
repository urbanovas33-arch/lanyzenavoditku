import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteLayout, PageHeader, btn } from "@/components/SiteLayout";
import { submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontakt — LANÝŽE NA VODÍTKU" },
      { name: "description", content: "Přihlaste se na trénink hledání lanýžů nebo se na cokoliv zeptejte." },
      { property: "og:site_name", content: "LANÝŽE NA VODÍTKU" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Kontakt — LANÝŽE NA VODÍTKU" },
      { property: "og:description", content: "Přihlaste se na trénink hledání lanýžů nebo se na cokoliv zeptejte." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const EMAIL = "petrau@volny.cz";
const field = "w-full rounded-xl border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring";

function Contact() {
  const send = useServerFn(submitContact);
  const [f, setF] = useState({ name: "", dog: "", training: "1x trénink", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setFailed(false);
    const result = await send({ data: f });
    setSending(false);
    if (result.ok) setSent(true);
    else setFailed(true);
  }

  return (
    <SiteLayout>
      <PageHeader eyebrow="KONTAKT" title="Napište nám" intro="ZAVOLEJTE / WhatsApp 731 44 62 32" />
      <section className="mx-auto max-w-2xl px-5 py-20">
        {sent ? (
          <div className="rounded-3xl bg-card p-8 text-center shadow-soft">
            <h2 className="text-2xl font-bold text-primary">Děkujeme!</h2>
            <p className="mt-3 text-muted-foreground">Vaše přihláška byla odeslána. Ozveme se vám co nejdříve.</p>
            <button type="button" onClick={() => { setF({ name: "", dog: "", training: "1x trénink", message: "" }); setSent(false); }} className={`${btn} mt-6`}>
              Poslat další
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5 rounded-3xl bg-card p-8 shadow-soft">
            <label className="block space-y-2"><span className="font-semibold">Jméno/Příjmení</span>
              <input required className={field} value={f.name} onChange={set("name")} /></label>
            <label className="block space-y-2"><span className="font-semibold">Kontakt/email/telefon</span>
              <input className={field} value={f.dog} onChange={set("dog")} /></label>
            <label className="block space-y-2"><span className="font-semibold">Vyberte</span>
              <select className={field} value={f.training} onChange={set("training")}>
                <option>1x trénink</option>
                <option>Vánoční permanentka - akce</option>
                <option>Permanentka 10x trénink</option>
              </select></label>
            <label className="block space-y-2"><span className="font-semibold">Zpráva</span>
              <textarea rows={5} className={field} value={f.message} onChange={set("message")} /></label>
            <button type="submit" disabled={sending} className={`${btn} w-full disabled:opacity-60`}>
              {sending ? "Odesílám…" : "POSLAT"}
            </button>
            {failed && (
              <p className="text-center text-sm text-destructive">Odeslání se nepovedlo. Zkuste to prosím znovu.</p>
            )}
            <p className="text-center text-sm text-muted-foreground">Nebo mi napište: {EMAIL}</p>
          </form>
        )}
      </section>
    </SiteLayout>
  );
}
