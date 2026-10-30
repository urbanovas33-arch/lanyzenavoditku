import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteLayout, PageHeader, btn } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & booking — Happy Paws Training" },
      { name: "description", content: "Book a dog training session or ask a question." },
      { property: "og:title", content: "Contact & booking — Happy Paws Training" },
      { property: "og:description", content: "Book a dog training session or ask a question." },
    ],
  }),
  component: Contact,
});

const EMAIL = "petrau@volny.cz";
const field = "w-full rounded-xl border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring";

function Contact() {
  const [f, setF] = useState({ name: "", dog: "", training: "1 trénink", message: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  function submit(e: FormEvent) {
    e.preventDefault();
    const body = `Name: ${f.name}\nDog: ${f.dog}\nTraining: ${f.training}\n\n${f.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Training booking – " + f.name)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <SiteLayout>
      <PageHeader eyebrow="KONTAKT" title="Napište nám" intro="Přihlášení se" />
      <section className="mx-auto max-w-2xl px-5 py-20">
        <form onSubmit={submit} className="space-y-5 rounded-3xl bg-card p-8 shadow-soft">
          <label className="block space-y-2"><span className="font-semibold">Jméno/Příjmení</span>
            <input required className={field} value={f.name} onChange={set("name")} /></label>
          <label className="block space-y-2"><span className="font-semibold">Jméno pejska</span>
            <input className={field} value={f.dog} onChange={set("dog")} /></label>
          <label className="block space-y-2"><span className="font-semibold">Trénink</span>
            <select className={field} value={f.training} onChange={set("training")}>
              <option>1 trénink</option><option>Soukromá lekce</option><option>Pernamentka 10x</option><option>Nevím ještě</option>
            </select></label>
          <label className="block space-y-2"><span className="font-semibold">Zpráva</span>
            <textarea rows={5} className={field} value={f.message} onChange={set("message")} /></label>
          <button type="submit" className={`${btn} w-full`}>POSLAT</button>
          <p className="text-center text-sm text-muted-foreground">Nebo mi napište: {EMAIL}</p>
        </form>
      </section>
    </SiteLayout>
  );
}
