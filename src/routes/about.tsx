import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import about1 from "@/assets/about-1.jpeg.asset.json";
import about2 from "@/assets/about-2.jpeg.asset.json";
import about3 from "@/assets/about-3.jpeg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About me — Happy Paws Training" },
      { name: "description", content: "Meet the trainer behind Happy Paws and the gentle way I work with dogs." },
      { property: "og:title", content: "About me — Happy Paws Training" },
      { property: "og:description", content: "Meet the trainer behind Happy Paws and the gentle way I work with dogs." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="O NÁS" title="Petra Urbanová a Hubert" intro="Trenérka a lektorka lanýžových psů a její pes Karl HUBERT Lagott Angel Navajo" />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div className="grid gap-4">
          <img src={about1.url} alt="Petra with Hubert" loading="lazy" className="w-full rounded-3xl object-cover shadow-soft" />
          <div className="grid grid-cols-2 gap-4">
            <img src={about2.url} alt="Hubert — Nejlepší pracovní pes 2025" loading="lazy" className="w-full rounded-3xl object-cover shadow-soft" />
            <img src={about3.url} alt="Petra a Hubert" loading="lazy" className="w-full rounded-3xl object-cover shadow-soft" />
          </div>
        </div>
        <div className="space-y-5 text-lg text-muted-foreground">
          <h2 className="text-3xl font-bold text-foreground">O nás</h2>
          <p>Trenérka hledání lanýžů.&nbsp;</p>
          <p>Petra s Hubert se věnují noseworku, hledání lanýžů a dalším psím sportům.&nbsp;<br />Klíčem úspěchu je trpělivost, systematický přístup a radost ze společné práce psa s člověkem.</p>
          <ul className="space-y-2 text-foreground">
            <li>🐾 První závod v hledání lanýžů v ČR 2026</li>
            <li>🐾 Zkouška hledání bílých lanýžů v Bagno di Romagna</li>
            <li>🐾 Nejlepší pracovní pes 2025 - Hubert</li>
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
