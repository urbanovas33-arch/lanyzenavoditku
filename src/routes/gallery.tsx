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
import poharekVideo from "@/assets/poharek-video.asset.json";
import poharekPodium from "@/assets/poharek-podium.asset.json";
import poharekVitezove from "@/assets/poharek-vitezove.asset.json";
import poharekVyhlaseni from "@/assets/poharek-vyhlaseni.asset.json";
import poharekDiplom from "@/assets/poharek-diplom.asset.json";
import poharekOceni from "@/assets/poharek-oceni.asset.json";
import poharekSkupina from "@/assets/poharek-skupina.asset.json";
import poharekTasky from "@/assets/poharek-tasky.asset.json";
import poharekLes1 from "@/assets/poharek-les-1.asset.json";
import poharekLes2 from "@/assets/poharek-les-2.asset.json";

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

type Item = { src: string; alt: string; video?: boolean };
type Album = { name: string; intro: string; items: Item[] };

const albums: Album[] = [
  {
    name: "Hubertův pohárek",
    intro: "Závody v lovu lanýžů — 25. 10. 2026",
    items: [
      { src: poharekVideo.url, alt: "Video z Hubertova pohárku", video: true },
      { src: poharekPodium.url, alt: "Vyhlášení vítězů u stupňů 1, 2, 3" },
      { src: poharekVitezove.url, alt: "Stupně vítězů: 1. Dante, 2. Yamie, 3. Bea" },
      { src: poharekVyhlaseni.url, alt: "Vyhlášení vítězů s diplomem" },
      { src: poharekDiplom.url, alt: "Předávání diplomů" },
      { src: poharekOceni.url, alt: "Předání ocenění" },
      { src: poharekSkupina.url, alt: "Účastníci závodu s pejsky" },
      { src: poharekTasky.url, alt: "Tašky Hubertův pohárek 2026" },
      { src: poharekLes1.url, alt: "Hledání v podzimním lese" },
      { src: poharekLes2.url, alt: "Tým v terénu" },
      { src: stand.url, alt: "Závody v lovu lanýžů 2026/25.10." },
    ],
  },
  {
    name: "Tréninky a akce",
    intro: "Fotky a videa z tréninků a akcí",
    items: [
      { src: hubertVideo.url, alt: "Video s Hubertem", video: true },
      { src: poster.url, alt: "Plakát Sportovní hledání lanýžů s Hubertem" },
      { src: hubertSuit.url, alt: "Hubert v obleku s kloboukem a kávou (AI)" },
      { src: clubItaliano.url, alt: "Club Italiano Lagotto — Máte doma lanýžového specialistu? 2025" },
      { src: studDog.url, alt: "Hubert — Nejlepší pracovní pes 2025" },
      { src: podzim.url, alt: "Podzimní trénink s Hubertem" },
    ],
  },
];

type Active = { album: number; index: number };

function Gallery() {
  const [active, setActive] = useState<Active | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () =>
      setActive((a) => {
        if (a === null) return a;
        const len = albums[a.album]!.items.length;
        return { album: a.album, index: (a.index - 1 + len) % len };
      }),
    [],
  );
  const next = useCallback(
    () =>
      setActive((a) => {
        if (a === null) return a;
        const len = albums[a.album]!.items.length;
        return { album: a.album, index: (a.index + 1) % len };
      }),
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

  const current = active === null ? null : albums[active.album]!.items[active.index]!;

  return (
    <SiteLayout>
      <PageHeader eyebrow="GALERIE" title="Tréninky a akce 2026" intro="Fotky a videa na INSTAGRAMU @lanyzenavoditku" />

      {albums.map((album, ai) => (
        <section key={album.name} className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold md:text-4xl">{album.name}</h2>
          <p className="mt-2 text-muted-foreground">{album.intro}</p>
          <div className="mt-8 columns-2 gap-5 md:columns-3">
            {album.items.map((p, i) => (
              <figure key={p.alt} className="mb-5 break-inside-avoid overflow-hidden rounded-3xl shadow-soft">
                <button
                  type="button"
                  onClick={() => setActive({ album: ai, index: i })}
                  className="block w-full cursor-zoom-in"
                  aria-label={`Zvětšit fotku: ${p.alt}`}
                >
                  {p.video ? (
                    <video src={p.src} muted playsInline autoPlay loop preload="metadata" className="max-h-[460px] w-full object-cover" />
                  ) : (
                    <img src={p.src} alt={p.alt} loading="lazy" className="w-full transition-transform duration-500 hover:scale-105" />
                  )}
                </button>
              </figure>
            ))}
          </div>
        </section>
      ))}

      {current && active && (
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
            {current.video ? (
              <video src={current.src} controls autoPlay playsInline className="max-h-[88vh] w-auto max-w-full rounded-2xl" />
            ) : (
              <img src={current.src} alt={current.alt} className="max-h-[88vh] w-auto max-w-full rounded-2xl object-contain" />
            )}
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {albums[active.album]!.name} · {current.alt} · {active.index + 1} / {albums[active.album]!.items.length}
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
