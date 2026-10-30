import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import trainer from "@/assets/trainer.jpg";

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
        <img src={trainer} alt="Sara with a golden retriever" loading="lazy" width={1008} height={1200} className="rounded-3xl shadow-soft" />
        <div className="space-y-5 text-lg text-muted-foreground">
          <h2 className="text-3xl font-bold text-foreground">O nás</h2>
          <p>Trenérka hledání lanýžů.&nbsp;</p>
          <p>Every dog is different, so every plan is too. Whether you have a wild puppy, a shy rescue or a dog who pulls on the leash, we'll work at your dog's pace.</p>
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
