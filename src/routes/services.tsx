import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader, btn } from "@/components/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Training & prices — Happy Paws Training" },
      { name: "description", content: "Puppy classes, private obedience lessons and agility sessions with clear prices." },
      { property: "og:title", content: "Training & prices — Happy Paws Training" },
      { property: "og:description", content: "Puppy classes, private obedience lessons and agility sessions with clear prices." },
    ],
  }),
  component: Services,
});

const services = [
  { name: "1 x trénink", price: "500 Kč", per: "", points: ["Malá skupina do 3 pejsků", "Plošné hledání lanýžů a značení", "90 minut"] },
  { name: "Majela - tréninková pomůcka", price: "100 Kč", per: "", points: ["Pomůcka na trénink", "Šroubovací - na vložení lanýže", "Šroubovací - na vložení lanýžové esence "], featured: true },
  { name: "Pernamentka 10x trénink", price: "4 500 Kč", per: "", points: ["10 x trénink, malá skupina", "Plošné hledání lanýžů a značení", "90 minut/ 1 trénink"] },
];

function Services() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="CENÍK TRÉNINKŮ" title="SPORTOVNÍ HLEDÁNÍ LANÝŽŮ" intro="Vyberte si z nabídky" />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.name} className={`flex flex-col rounded-3xl p-8 shadow-soft ${s.featured ? "bg-secondary text-secondary-foreground" : "bg-card"}`}>
            <h2 className="text-2xl font-bold">{s.name}</h2>
            <p className="mt-4"><span className="font-display text-4xl font-bold">{s.price}</span> <span className="opacity-70">{s.per}</span></p>
            <ul className="mt-6 flex-1 space-y-2">
              {s.points.map((p) => <li key={p}>🐾 {p}</li>)}
            </ul>
            <Link to="/contact" className={`${btn} mt-8`}>OBJEDNAT</Link>
          </div>
        ))}
      </section>
    </SiteLayout>
  );
}
