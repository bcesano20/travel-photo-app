import Image from "next/image";
import type { StaticImageData } from "next/image";
import Link from "next/link";

import { patagonia1, patagonia2, patagonia3, patagonia4 } from "@/assets";
import { ROUTES } from "@/helpers/constants";
import { CheckIcon } from "../CheckIcon";

interface GalleryTile {
  id: string;
  image: StaticImageData;
  isVideo?: boolean;
}

interface Statistic {
  id: string;
  value: string;
  accent?: string; // Last part of the headline, highlighted in orange.
  description: string;
}

// 4 photos laid out in 12 slots so that no tile has the same photo next to it or above it.
const GALLERY_TILES: GalleryTile[] = [
  { id: "tile-1", image: patagonia1 },
  { id: "tile-2", image: patagonia2 },
  { id: "tile-3", image: patagonia3, isVideo: true },
  { id: "tile-4", image: patagonia4 },
  { id: "tile-5", image: patagonia2 },
  { id: "tile-6", image: patagonia1 },
  { id: "tile-7", image: patagonia4 },
  { id: "tile-8", image: patagonia3 },
  { id: "tile-9", image: patagonia3 },
  { id: "tile-10", image: patagonia4 },
  { id: "tile-11", image: patagonia1 },
  { id: "tile-12", image: patagonia2 },
];

const HIGHLIGHTS = ["Sin re-compresión", "Sin cuentas para visitantes", "Enlaces revocables"];

const STATISTICS: Statistic[] = [
  {
    id: "quality",
    value: "100",
    accent: "%",
    description: "Resolución y bitrate originales, sin re-codificar.",
  },
  {
    id: "accounts",
    value: "0 ",
    accent: "cuentas",
    description: "Tus visitantes no se registran: solo abren el enlace.",
  },
  {
    id: "revoke",
    value: "1 ",
    accent: "clic",
    description: "Para revocar el acceso a un álbum cuando quieras.",
  },
  {
    id: "cdn",
    value: "CDN",
    description: "Fotos y videos servidos rápido, estés donde estés.",
  },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-x-clip bg-linear-to-b from-sky-50 to-white">
      <div className="mx-auto grid max-w-300 items-center gap-16 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-24">
        {/* Text Container */}
        <div>
          <h1 className="text-navy text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block">Tus viajes,</span>
            <span className="block">contados en su</span>
            <span className="block">
              <span className="text-orange-500 italic">calidad original</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Una nueva forma de mostrar tus experiencias a tus seres queridos. Vos organizás los
            álbumes; ellos solo abren un enlace y recorren cada foto y video tal como lo viviste.
          </p>
          {/* Buttons Container */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={ROUTES.LOGIN}
              className="btn-primary px-6 py-3 text-center text-base shadow-lg shadow-orange-500/30"
            >
              Comenzar Experiencia
            </Link>
            <Link
              href="#como-funciona"
              className="btn-secondary bg-white px-6 py-3 text-center text-base"
            >
              ▶ Ver cómo funciona
            </Link>
          </div>
          {/* Highlights checkmarks container */}
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <CheckIcon />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Sample Images Container */}
        <div
          role="img"
          aria-label="Vista previa de un álbum compartido: Patagonia en otoño, con 148 fotos y 12 videos"
          className="relative mt-6 lg:mt-0"
        >
          {/* Browser window */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            <div className="flex items-center gap-3 rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <p className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1.5 text-xs text-slate-500">
                🔒 travelphoto.app/gallery/k7Qx…2pL
              </p>
            </div>

            <div className="p-4 sm:p-6">
              <p className="text-xs text-slate-500">Marzo 2026 · 148 fotos · 12 videos</p>
              <p className="text-navy mt-1 mb-4 [font-family:var(--font-heading)] text-xl font-bold sm:text-2xl">
                Patagonia en otoño
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {GALLERY_TILES.map(({ id, image, isVideo }) => (
                  <div key={id} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 140px, 22vw"
                      placeholder="blur"
                      className="object-cover"
                    />
                    {isVideo && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-white">
                        ▶
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating card: upload progress */}
          <div className="absolute -top-12 right-2 flex w-60 items-center gap-3 rounded-xl bg-white p-3 shadow-xl ring-1 shadow-slate-900/10 ring-slate-100 sm:top-17.5 sm:-right-4 xl:-right-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-lg font-bold text-sky-600">
              ↑
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-navy text-sm font-semibold">Subiendo 24 archivos</p>
              <p className="text-xs text-slate-500">sin pérdida de calidad</p>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[70%] rounded-full bg-orange-500" />
              </div>
            </div>
          </div>

          {/* Floating card: shared link */}
          <div className="absolute -bottom-8 left-2 flex items-center gap-3 rounded-xl bg-white p-3 shadow-xl ring-1 shadow-slate-900/10 ring-slate-100 sm:bottom-14 sm:-left-4 lg:-left-10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50">
              🔗
            </span>
            <div>
              <p className="text-navy text-sm font-semibold">Enlace compartido</p>
              <p className="text-xs text-slate-500">Protegido · vence en 30 días</p>
            </div>
          </div>
        </div>
      </div>
      {/* Navy blue Statistics Container */}
      <div className="bg-navy">
        {/* gap-px over a translucent background draws the dividers between cells at any width. */}
        <ul className="mx-auto grid max-w-300 grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {STATISTICS.map(({ id, value, accent, description }) => (
            <li key={id} className="bg-navy px-6 py-8 lg:px-7 lg:py-9">
              <p className="[font-family:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
                {value}
                {accent && <span className="text-orange-500">{accent}</span>}
              </p>
              <p className="mt-2 max-w-64 text-sm leading-relaxed text-slate-400">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HeroSection;
