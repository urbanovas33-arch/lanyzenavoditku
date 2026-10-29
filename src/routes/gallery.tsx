import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import hero from "@/assets/hero.jpg";
import puppy from "@/assets/puppy.jpg";
import agility from "@/assets/agility.jpg";
import trainer from "@/assets/trainer.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Happy Paws Training" },
      { name: "description", content: "Photos of the happy dogs I've trained: puppies, family dogs and agility stars." },
      { property: "og:title", content: "Gallery — Happy Paws Training" },
      { property: "og:description", content: "Photos of the happy dogs I've trained: puppies, family dogs and agility stars." },
    ],
  }),
  component: Gallery,
});

const photos = [
  { src: hero, alt: "Border collie in a meadow" },
  { src: puppy, alt: "Puppy learning to sit" },
  { src: agility, alt: "Dog jumping an agility hurdle" },
  { src: trainer, alt: "Sara with a golden retriever" },
];

function Gallery() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Gallery" title="Our happy pupils" intro="A few moments from training — smiles, wagging tails and big progress." />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-20 sm:grid-cols-2">
        {photos.map((p) => (
          <figure key={p.alt} className="overflow-hidden rounded-3xl shadow-soft">
            <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105" />
          </figure>
        ))}
      </section>
    </SiteLayout>
  );
}
