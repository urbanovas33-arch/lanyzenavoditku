import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader, btn } from "@/components/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Ceník — LANÝŽE NA VODÍTKU" },
      { name: "description", content: "Ceník tréninků sportovního hledání lanýžů — jednotlivá lekce i permanentka na 10 tréninků." },
      { property: "og:site_name", content: "LANÝŽE NA VODÍTKU" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Ceník — LANÝŽE NA VODÍTKU" },
      { property: "og:description", content: "Ceník tréninků sportovního hledání lanýžů — jednotlivá lekce i permanentka na 10 tréninků." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  { name: "1 x trénink\n\n", price: "700 Kč", per: "", points: ["Malá skupina do 3 pejsků", "Plošné hledání lanýžů a jejich značení", "90 minut"] },
  { name: "Vánoční akce\n- permanentka", price: "5 000 Kč", per: "", points: ["10x trénink", "Plošné hledání lanýžů a jejich značení", "90min / 1 trénink"], featured: true },
  { name: "Permanentka 10x trénink", price: "6 000 Kč", per: "", points: ["10 x trénink", "Plošné hledání lanýžů a značení", "90 minut/ 1 trénink"] },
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
