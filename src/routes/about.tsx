import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import about1 from "@/assets/petra-hubert-club-italiano.jpeg.asset.json";
import forestTraining from "@/assets/petra-hubert-forest-training.jpg.asset.json";
import trophy from "@/assets/nejlepsi-pracovni-pes-lgr-2025.jpeg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "O nás — LANÝŽE NA VODÍTKU" },
      { name: "description", content: "Petra Urbanová a Hubert — jak se z lagotta stane lanýžový specialista." },
      { property: "og:site_name", content: "LANÝŽE NA VODÍTKU" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "O nás — LANÝŽE NA VODÍTKU" },
      { property: "og:description", content: "Petra Urbanová a Hubert — jak se z lagotta stane lanýžový specialista." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="O NÁS" title="Petra Urbanová a Hubert" intro="Trenérka a lektorka lanýžových psů a její pes Karl HUBERT Lagott Angel Navajo" />
      <section className="mx-auto flow-root max-w-6xl px-5 py-20">
        <div className="mb-8 w-full md:float-left md:mb-6 md:mr-8 md:w-1/2">
          <img src={about1.url} alt="Petra with Hubert" loading="lazy" className="w-full rounded-3xl object-cover shadow-soft" />
        </div>
        <div className="space-y-5 text-lg text-muted-foreground">
          <h2 className="text-3xl font-bold text-foreground">O nás</h2>
          <p>{"\n"}</p>
          <p>Petra s Hubert - tým s nosem na lanýže<br /><br /><br />Jsme dvojice, kterou spojuje radost ze společné práce a psích sportů. S Hubertem, psem plemene Lagotto Romagnolo, se věnujeme především noseworku a hlednání lanýžů, ale baví nás i další kynologické discpilíny.<br /><br /><br />Naše společná cesta a poctivý trénink přinesly i krásné úspěchy. V říjmu 2025 jsme v italském Bagno di Romagna úspěšně složili zkoušku v hledání vzácných bílých lanýžů a Hubert byl za své výkony vyhlášen Nejlepším pracovním psem LGR roku 2025.&nbsp;<br /><br /><br />Nadšení pro tuto jedinečnou disciplínu rádi předáváme dál. V říjnu 2026 jsme v táborském lesparku Pintovka uspořádali historicky první závody v hledání lanýžů v Čechách - Hubertův pohárek.&nbsp;</p>
        </div>
        <div className="clear-both pt-10 md:float-right md:clear-none md:ml-8 md:w-1/3">
          <img src={trophy.url} alt="Pohár Nejlepší pracovní pes LGR 2025" loading="lazy" className="w-full rounded-3xl object-cover shadow-soft" />
        </div>
        <div className="clear-both pt-10">
          <img src={forestTraining.url} alt="Petra a Hubert při společném tréninku v lese" loading="lazy" className="h-auto w-full rounded-3xl shadow-soft" />
        </div>
      </section>
    </SiteLayout>
  );
}
