import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, btn, btnOutline } from "@/components/SiteLayout";
import heroAsset from "@/assets/hubert-hero.jpg.asset.json";
const hero = heroAsset.url;
import puppy from "@/assets/puppy-classes.jpeg.asset.json";
import agility from "@/assets/pernamentka.jpeg.asset.json";
import truffleTraining from "@/assets/truffle-training-2.jpeg.asset.json";
import vanocni from "@/assets/vanocni-akce.jpeg.asset.json";
import trainer from "@/assets/trainer.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lagotto Hubert — Sportovní hledání lanýžů" },
      { name: "description", content: "Sportovní hledání lanýžů s Hubertem — tréninky, závody a akce pro vás a vašeho pejska." },
      { property: "og:title", content: "Lagotto Hubert — Sportovní hledání lanýžů" },
      { property: "og:description", content: "Sportovní hledání lanýžů s Hubertem — tréninky, závody a akce pro vás a vašeho pejska." },
    ],
  }),
  component: Index,
});

const cards = [
  { img: vanocni.url, title: "Vánoční akce", text: "Permanentka na 10 tréninků za 5 000,-" },
  { img: puppy.url, title: "Hubertův pohárek 2026", text: "Závody v lovu lanýžů 25.10.2026 v Táboře." },
  { img: truffleTraining.url, title: "Sportovní hledání lanýžů", text: "Čmuchání s Vaším Lagotto Romagnolo" },
  { img: agility.url, title: "PERNAMENTKA", text: "Pernamentka na 10 tréninků" },
];

function Index() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Lagotto Romagnolo Hubert" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto max-w-6xl px-5 py-28 md:py-40">
          <p className="font-semibold uppercase tracking-widest text-accent">{"\n"}</p>
          <h1 className="mt-3 max-w-xl text-5xl font-bold leading-tight text-primary-foreground md:text-6xl">
            SPORTOVNÍ HLEDÁNÍ LANÝŽŮ
          </h1>
          <p className="mt-5 max-w-md text-lg text-primary-foreground/90">
            Představujeme v České republice zcela novou kynologickou disciplínu, ve které nejde jen o výkon jednotlivce, ale o dokonalou souhru týmu - člověka a jeho psa.{"\u00a0\n"}
            Bud´te u zrodu nové disciplíny v republice a psát historii tohoto sportu u nás.{"\u00a0\n"}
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
            <Link to="/services" key={c.title} className="group overflow-hidden rounded-2xl bg-card shadow-soft transition-transform hover:-translate-y-1">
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
          <p className="max-w-lg text-muted-foreground">Napište mi o Vašem pejskovi a co s ním chcete dosáhnout.</p>
          <Link to="/contact" className={btn}>Napsat</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
