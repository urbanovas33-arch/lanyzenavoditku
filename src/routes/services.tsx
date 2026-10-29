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
  { name: "1 trénink", price: "450 Kč", per: "per lesson", points: ["Small group, up to 5 puppies", "Socialising & basic commands", "60 minutes"] },
  { name: "Soukromá lekce", price: "800 Kč", per: "trénink", points: ["One-on-one with you and your dog", "značení nálezu, hledání tréninkového lanýže", "45 minutes"], featured: true },
  { name: "Pernamentka 10x trénink", price: "550 Kč", per: "per lesson", points: ["Jumps, tunnels and weaving", "Builds confidence and focus", "60 minutes"] },
];

function Services() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="CENÍK TRÉNINKŮ" title="SPORTOVNÍ HLEDÁNÍ LANÝŽŮ" intro="Simple, honest prices. Not sure what fits? Write to me and we'll figure it out." />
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
