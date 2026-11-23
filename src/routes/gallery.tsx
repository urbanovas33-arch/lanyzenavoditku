import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import poster from "@/assets/gallery-poster.jpeg.asset.json";
import hubertSuit from "@/assets/gallery-hubert-suit.jpeg.asset.json";
import stand from "@/assets/gallery-stand.jpeg.asset.json";
import clubItaliano from "@/assets/club-italiano-lagotto.jpeg.asset.json";
import studDog from "@/assets/hubert-stud-dog.jpeg.asset.json";
import hubertVideo from "@/assets/hubert-video.mp4.asset.json";
import podzim from "@/assets/podzimni-trenink-hubert.jpeg.asset.json";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — LANÝŽE NA VODÍTKU" },
      { name: "description", content: "Fotky a videa z tréninků a akcí 2026 — Instagram @lanyzenavoditku." },
      { property: "og:site_name", content: "LANÝŽE NA VODÍTKU" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Galerie — LANÝŽE NA VODÍTKU" },
      { property: "og:description", content: "Fotky a videa z tréninků a akcí 2026 — Instagram @lanyzenavoditku." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gallery,
});

const photos: { src: string; alt: string; video?: boolean }[] = [
  { src: hubertVideo.url, alt: "Video s Hubertem", video: true },
  { src: poster.url, alt: "Plakát Sportovní hledání lanýžů s Hubertem" },
  { src: hubertSuit.url, alt: "Hubert v obleku s kloboukem a kávou (AI)" },
  { src: stand.url, alt: "Závody v lovu lanýžů 2026/25.10." },
  { src: clubItaliano.url, alt: "Club Italiano Lagotto — Máte doma lanýžového specialistu? 2025" },
  { src: studDog.url, alt: "Hubert — Nejlepší pracovní pes 2025" },
  { src: podzim.url, alt: "Podzimní trénink s Hubertem" },
];

function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    [],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % photos.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, prev, next]);

  return (
    <SiteLayout>
      <PageHeader eyebrow="GALERIE" title="Tréninky a akce 2026" intro="Fotky a videa na INSTAGRAMU @lanyzenavoditku" />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-20 sm:grid-cols-2">
        {photos.map((p, i) => (
          <figure key={p.alt} className="overflow-hidden rounded-3xl shadow-soft">
            <button
              type="button"
              onClick={() => setActive(i)}
              className="block w-full cursor-zoom-in"
              aria-label={`Zvětšit fotku: ${p.alt}`}
            >
              {p.video ? (
                <video src={p.src} muted playsInline autoPlay loop preload="metadata" className="aspect-[4/3] w-full object-cover" />
              ) : (
              <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105" />
              )}
            </button>
          </figure>
        ))}
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Prohlížeč fotek"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Zavřít"
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Předchozí fotka"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 sm:left-6"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <figure className="flex max-h-full w-full max-w-7xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {photos[active]!.video ? (
              <video src={photos[active]!.src} controls autoPlay playsInline className="max-h-[88vh] w-auto max-w-full rounded-2xl" />
            ) : (
            <img
              src={photos[active]!.src}
              alt={photos[active]!.alt}
              className="max-h-[88vh] w-auto max-w-full rounded-2xl object-contain"
            />
            )}
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {photos[active]!.alt} · {active + 1} / {photos.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Další fotka"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 sm:right-6"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>
      )}
    </SiteLayout>
  );
}
