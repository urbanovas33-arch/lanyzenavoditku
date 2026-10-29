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

const EMAIL = "hello@happypaws.example";
const field = "w-full rounded-xl border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring";

function Contact() {
  const [f, setF] = useState({ name: "", dog: "", training: "Puppy class", message: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  function submit(e: FormEvent) {
    e.preventDefault();
    const body = `Name: ${f.name}\nDog: ${f.dog}\nTraining: ${f.training}\n\n${f.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Training booking – " + f.name)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <SiteLayout>
      <PageHeader eyebrow="Contact" title="Let's train together" intro="Tell me a little about your dog and what you'd like to work on." />
      <section className="mx-auto max-w-2xl px-5 py-20">
        <form onSubmit={submit} className="space-y-5 rounded-3xl bg-card p-8 shadow-soft">
          <label className="block space-y-2"><span className="font-semibold">Your name</span>
            <input required className={field} value={f.name} onChange={set("name")} /></label>
          <label className="block space-y-2"><span className="font-semibold">Dog's name & breed</span>
            <input className={field} value={f.dog} onChange={set("dog")} /></label>
          <label className="block space-y-2"><span className="font-semibold">Training</span>
            <select className={field} value={f.training} onChange={set("training")}>
              <option>Puppy class</option><option>Private lesson</option><option>Agility session</option><option>Not sure yet</option>
            </select></label>
          <label className="block space-y-2"><span className="font-semibold">Message</span>
            <textarea rows={5} className={field} value={f.message} onChange={set("message")} /></label>
          <button type="submit" className={`${btn} w-full`}>Send message</button>
          <p className="text-center text-sm text-muted-foreground">Or email me directly: {EMAIL}</p>
        </form>
      </section>
    </SiteLayout>
  );
}
