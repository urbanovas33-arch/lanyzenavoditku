import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, btn, btnOutline } from "@/components/SiteLayout";
import heroAsset from "@/assets/petra-hubert-forest.jpg.asset.json";
const hero = heroAsset.url;
import puppy from "@/assets/puppy-classes.jpeg.asset.json";
import agility from "@/assets/pernamentka.jpeg.asset.json";
import truffleTraining from "@/assets/truffle-training-2.jpeg.asset.json";
import vanocni from "@/assets/vanocni-akce.jpeg.asset.json";
import hubertHledani from "@/assets/hubert-hledani.jpeg.asset.json";
import trainer from "@/assets/trainer.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LANÝŽE NA VODÍTKU — Sportovní hledání lanýžů" },
      { name: "description", content: "Sportovní hledání lanýžů s Hubertem — tréninky, závody a akce pro vás a vašeho pejska." },
      { property: "og:site_name", content: "LANÝŽE NA VODÍTKU" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "LANÝŽE NA VODÍTKU — Sportovní hledání lanýžů" },
      { property: "og:description", content: "Sportovní hledání lanýžů s Hubertem — tréninky, závody a akce pro vás a vašeho pejska." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Index,
});

const cards = [
  { img: vanocni.url, title: "Vánoční akce", text: "Permanentka na 10 tréninků za 5 000,-", to: "/services" },
  { img: puppy.url, title: "Hubertův pohárek 2026", text: "Závody v lovu lanýžů 25.10.2026 v Táboře.", to: "/gallery" },
  { img: truffleTraining.url, title: "Sportovní hledání lanýžů", text: "Čmuchání s Vaším Lagotto Romagnolo", to: "/services" },
  { img: agility.url, title: "PERMANENTKA", text: "Permanentka na 10 tréninků", to: "/services" },
];

function Index() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Lagotto Romagnolo Hubert" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover object-center md:object-right" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-28 md:pt-14 md:pb-40">
          <h1 className="max-w-xl text-5xl font-bold leading-tight text-primary-foreground md:text-6xl">
            SPORTOVNÍ HLEDÁNÍ LANÝŽŮ
          </h1>
          <p className="mt-5 max-w-sm text-lg text-primary-foreground/90">
            Představujeme v České republice zcela novou kynologickou disciplínu, ve které nejde jen o výkon jednotlivce, ale o dokonalou souhru týmu - člověka a jeho psa.{"\u00a0\u00a0\n"}
            Bud´te u zrodu nové disciplíny v republice a psát historii tohoto sportu u nás.{"\u00a0\u00a0\n"}
            Dva parťáci, jeden tým - od prvních tréninků až na mistrovskou úroveň
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className={btn}>REZERVACE</Link>
            <Link to="/services" className={btnOutline}>INFORMACE</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold md:text-4xl">AKTUALITY</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Link to={c.to} key={c.title} className="group overflow-hidden rounded-2xl bg-card shadow-soft transition-transform hover:-translate-y-1">
              <img src={c.img} alt={c.title} loading="lazy" width={1024} height={1024} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-muted-foreground">{c.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sage/30">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-16 text-center">
          <h2 className="text-3xl font-bold">Chcete začít a nevíte jak?</h2>
          <p className="max-w-lg whitespace-pre-line text-muted-foreground">{"Čich psa , intuice člověka a dokonalá souhra obou.\u00a0 Pes přináší svůj geniální čich, vy mu dáváte podporu a dokážete číst jeho řeč těla.\u00a0\nBez vzájemného napojení a týmové práce se neobejdete - úspěch je vždy dílem obou.\u00a0 Pes dokáže pod povrchem vycítit i tu nejjemnější stopu vzácné vůně, ale bez vedení, čtení jemných signálů a správného načasování ze strany psovoda by byl úkol poloviční.\u00a0 Člověk a pes tu tvoří jeden sehraný organismus.\u00a0 Každý nález je společným vítězstvím , které prohlubuje vzájemnou důvěru a porozumění.\u00a0"}</p>
          <img src={hubertHledani.url} alt="Hubert při hledání lanýžů" className="w-full max-w-lg rounded-2xl shadow-soft" loading="lazy" />
          <p className="max-w-lg whitespace-pre-line text-muted-foreground">{"Hledání lanýžů s Hubertem nabízí unikátní spojení přírody a zábavy pro každého psího nadšence.\u00a0 Naše tréninky jsou pečlivě přizpůsobené jak úplným začátečníkům, tak pokročilým týmům, kteří chtějí svoje dovednosti v terénu posunout na mistrovskou úroveň.\u00a0 \u00a0Začátečníci procházejí postupným výcvikem od základního seznámení s pachem lanýže ( imprinting ) až po nácvik spolehlivého markeru, tedy přesného označení místa nálezu.\u00a0 Při tréninku pracujeme s majelou, výcvikovou pomůckou ve tvaru malého míčku. Jakmile pes pach bezpečně rozpozná, učí se ho jasně a klidně lokalizovat bez poškození vzácné houby.\u00a0 Pokročilé týmy se zaměřují na reálnou praxi a náročnější výzvy. Jejich úkolem je v různě složitých přírodních terénech vyhledat\na vyznačit minimálně tři skryté vzorky, což prověří vytrvalost, soustředění i přesnost psa v proměnlivých podmínkách.\u00a0 \u00a0Systematické tréninky vás krok za krokem připraví na oficiální závody až po mistrovskou úroveň.\u00a0 Práce nosem je pro Lagotto Romagnolo tou nejpřirozenější a nejvíce naplňující aktivitou. Přijďte si vyzkoušet, jaké to je, když se naplno spolehnete jeden na druhého.\u00a0"}</p>
          <Link to="/contact" className={btn}>Napsat</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
