import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

import {
  barcelona,
  brazil,
  patagonia1,
  patagonia2,
  patagonia3,
  premiaDeMar1,
  scotland,
} from "@/assets";

// ---------- Mock-up data ----------

const ALBUM_PREVIEWS = [
  { id: "barcelona", label: "Barcelona", image: barcelona },
  { id: "scotland", label: "Escocia", image: scotland },
  { id: "brazil", label: "Brasil", image: brazil },
];

const UPLOADS = [
  { id: "photo", name: "IMG_4021.HEIC", percent: 100 },
  { id: "video", name: "VID_0187.MOV", percent: 62 },
];

// A tile without an image is a thumbnail the worker hasn't generated yet.
interface ThumbnailTile {
  id: string;
  image?: StaticImageData;
}

const THUMBNAIL_TILES: ThumbnailTile[] = [
  { id: "tile-1", image: premiaDeMar1 },
  { id: "tile-2", image: patagonia1 },
  { id: "tile-3" },
  { id: "tile-4", image: patagonia3 },
  { id: "tile-5" },
  { id: "tile-6", image: patagonia2 },
];

// ---------- Mock-ups (decorative: each one is wrapped in role="img" by its card) ----------

const AlbumsMock = () => (
  <ul className="grid grid-cols-3 gap-2 lg:gap-3">
    {ALBUM_PREVIEWS.map(({ id, label, image }) => (
      <li key={id} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="relative aspect-3/2">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 170px, 30vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
        <p className="text-navy truncate px-2 py-2 text-xs font-semibold lg:px-3 lg:text-sm">
          {label}
        </p>
      </li>
    ))}
  </ul>
);

const UploadMock = () => (
  <div>
    <p className="rounded-xl border-2 border-dashed border-orange-300 bg-white/70 px-3 py-3 text-center text-sm font-semibold text-orange-600">
      ↑ Arrastrá tus archivos aquí
    </p>
    <ul className="mt-4 space-y-2">
      {UPLOADS.map(({ id, name, percent }) => (
        <li key={id} className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-3 text-xs">
          <span className="truncate text-slate-600">{name}</span>
          <span className="h-1.5 overflow-hidden rounded-full bg-white">
            <span
              className="block h-full rounded-full bg-orange-500"
              style={{ width: `${percent}%` }}
            />
          </span>
          <span className="text-right text-slate-500">{percent === 100 ? "✓" : `${percent}%`}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ThumbnailsMock = () => (
  <ul className="grid grid-cols-3 gap-2">
    {THUMBNAIL_TILES.map(({ id, image }) => (
      <li key={id} className="relative aspect-4/3 overflow-hidden rounded-lg">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 700px) 130px, 30vw"
            placeholder="blur"
            className="object-cover"
          />
        ) : (
          <span className="flex h-full items-center justify-center bg-neutral-200 text-xs text-slate-500">
            <span className="lg:hidden">…</span>
            <span className="hidden lg:inline">procesando…</span>
          </span>
        )}
      </li>
    ))}
  </ul>
);

const ShareLinkMock = () => (
  <div>
    <div className="rounded-xl bg-white/10 p-3 lg:p-4">
      <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
        <p className="text-xs font-semibold text-white lg:text-sm">Enlace para la familia</p>
        <p className="flex shrink-0 items-center gap-1.5 text-xs text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Activo
        </p>
      </div>
      <p className="mt-3 text-xs text-slate-300">🔒 Con contraseña</p>
      <p className="mt-1.5 text-xs text-slate-300">⏳ Vence el 30/12/2026</p>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      <span className="rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-orange-500/30">
        Copiar enlace
      </span>
      <span className="rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold text-white">
        Revocar
      </span>
    </div>
  </div>
);

const QualityMock = () => (
  <>
    <Image
      src={patagonia1}
      alt=""
      fill
      sizes="(min-width: 1024px) 384px, (min-width: 700px) 33vw, 100vw"
      placeholder="blur"
      className="object-cover"
    />
    <div className="bg-navy/90 absolute right-3 bottom-3 rounded-lg px-3 py-2 text-xs text-white">
      <p>6048 × 4024 px</p>
      <p className="text-orange-400">Original · sin re-encode</p>
    </div>
  </>
);

// ---------- Cards ----------

interface Feature {
  id: string;
  tag: string;
  title: string;
  description: string;
  mock: ReactNode;
  mockLabel: string;
  cardClassName: string; // Grid columns it spans from 700px up.
  mockClassName: string; // Background and padding of the visual area.
}

const FEATURES: Feature[] = [
  {
    id: "albums",
    tag: "Organización",
    title: "Álbumes por viaje",
    description:
      "Agrupá fotos y videos por destino, con imagen de portada y rango de fechas. Cada viaje queda contado en su propio espacio.",
    mock: <AlbumsMock />,
    mockLabel: "Vista previa de tres álbumes: Barcelona, Escocia y Brasil",
    cardClassName: "min-[700px]:col-span-3",
    mockClassName: "bg-sky-50 p-5 lg:p-8",
  },
  {
    id: "uploads",
    tag: "Subida directa",
    title: "Archivos pesados, sin esperas",
    description:
      "Las subidas van directo al almacenamiento con URLs prefirmadas: los archivos grandes nunca pasan por el servidor.",
    mock: <UploadMock />,
    mockLabel: "Zona para arrastrar archivos con dos subidas en curso",
    cardClassName: "min-[700px]:col-span-3",
    mockClassName: "bg-orange-50 p-5 lg:p-8",
  },
  {
    id: "thumbnails",
    tag: "En segundo plano",
    title: "Miniaturas automáticas",
    description:
      "Un worker genera las miniaturas y extrae los metadatos EXIF mientras seguís subiendo. La interfaz nunca se traba.",
    mock: <ThumbnailsMock />,
    mockLabel: "Cuadrícula de miniaturas, dos de ellas todavía procesándose",
    cardClassName: "min-[700px]:col-span-2",
    mockClassName: "bg-neutral-100 p-5",
  },
  {
    id: "links",
    tag: "Compartir",
    title: "Enlaces bajo tu control",
    description:
      "Links de solo lectura por álbum, con contraseña y vencimiento opcionales. Los podés revocar en cualquier momento.",
    mock: <ShareLinkMock />,
    mockLabel: "Panel de un enlace compartido: activo, con contraseña y vencimiento",
    cardClassName: "min-[700px]:col-span-2",
    mockClassName: "bg-navy p-5",
  },
  {
    id: "quality",
    tag: "Calidad",
    title: "Resolución original vía CDN",
    description:
      "Cada archivo se sirve tal cual lo tomaste, con su resolución y bitrate, desde una CDN que lo hace llegar rápido.",
    mock: <QualityMock />,
    mockLabel: "Foto con una etiqueta que indica resolución original de 6048 por 4024 píxeles",
    cardClassName: "min-[700px]:col-span-2",
    mockClassName: "relative h-52",
  },
];

const FeaturesSection = () => {
  return (
    <section id="funcionalidades" className="scroll-mt-16 bg-neutral-50 md:scroll-mt-20">
      <div className="mx-auto max-w-300 px-4 py-16 sm:px-6 lg:py-24">
        {/* Title Container */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            Funcionalidades
          </p>
          <h2 className="text-navy mt-3 text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
            Todo lo que necesitás para mostrar un viaje, nada que sobre
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Cada parte de la app está pensada para que subir sea rápido y mirar sea un placer.
          </p>
        </div>

        {/* Grid Sample Screens Container: 1 column on mobile, 6 columns from 700px */}
        <ul className="mt-12 grid grid-cols-1 gap-6 min-[700px]:grid-cols-6">
          {FEATURES.map(
            ({ id, tag, title, description, mock, mockLabel, cardClassName, mockClassName }) => (
              <li
                key={id}
                className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white ${cardClassName}`}
              >
                <div
                  role="img"
                  aria-label={mockLabel}
                  className={`shrink-0 overflow-hidden min-[700px]:flex min-[700px]:h-60 min-[700px]:flex-col min-[700px]:justify-center lg:h-52 ${mockClassName}`}
                >
                  {mock}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="self-start rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                    {tag}
                  </p>
                  <h3 className="text-navy mt-4 text-xl font-bold sm:text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {description}
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
};

export default FeaturesSection;
