import Image from "next/image";
import type { StaticImageData } from "next/image";

import { premiaDeMar1, premiaDeMar2, premiaDeMar3 } from "@/assets";
import { branding } from "@/helpers/branding";

interface CollagePhoto {
  id: string;
  image: StaticImageData;
  alt: string;
  frameClassName: string; // Position, size and tilt of the white frame inside the collage.
  sizes: string;
  imageClassName?: string;
}

interface Comparison {
  id: string;
  title: string;
  description: string;
  cardClassName: string;
  titleClassName: string;
  descriptionClassName: string;
}

// Drawn back to front: later frames sit on top of the earlier ones (see the z-index in each).
const COLLAGE_PHOTOS: CollagePhoto[] = [
  {
    id: "beach",
    image: premiaDeMar1,
    alt: "Playa y paseo marítimo de Premià de Mar bajo un cielo despejado",
    frameClassName: "top-[6%] left-0 z-0 aspect-5/4 w-[58%] -rotate-3",
    sizes: "(min-width: 1024px) 320px, 60vw",
  },
  {
    id: "square",
    image: premiaDeMar2,
    alt: "Plaza y edificios de ladrillo en Premià de Mar",
    frameClassName: "top-0 right-[3%] z-10 aspect-3/4 w-[42%] rotate-2",
    sizes: "(min-width: 1024px) 230px, 45vw",
  },
  {
    id: "street",
    image: premiaDeMar3,
    alt: "Calle peatonal con árboles en Premià de Mar",
    frameClassName: "bottom-0 left-[10%] z-20 aspect-3/2 w-[62%] -rotate-2",
    sizes: "(min-width: 1024px) 350px, 65vw",
    imageClassName: "object-[50%_35%]", // The photo is portrait: keep the trees, not the pavement.
  },
];

const COMPARISONS: Comparison[] = [
  {
    id: "usual",
    title: "Lo de siempre",
    description:
      "Carpetas compartidas, archivos comprimidos, permisos confusos y cuentas obligatorias.",
    cardClassName: "bg-neutral-100",
    titleClassName: "text-slate-500",
    descriptionClassName: "text-slate-600",
  },
  {
    id: "app",
    title: `Con ${branding.appName}`,
    description: "Álbumes cuidados, calidad original y un enlace que vos controlás.",
    cardClassName: "border border-orange-200 bg-orange-50",
    titleClassName: "text-orange-600",
    descriptionClassName: "text-navy",
  },
];

const DescriptionSection = () => {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-300 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Images from Premia de Mar Container */}
        <div className="relative mx-auto aspect-10/9 w-full max-w-136">
          {COLLAGE_PHOTOS.map(({ id, image, alt, frameClassName, sizes, imageClassName }) => (
            <div
              key={id}
              className={`absolute overflow-hidden rounded-2xl border-4 border-white bg-white shadow-2xl shadow-slate-900/20 ${frameClassName}`}
            >
              <Image
                src={image}
                alt={alt}
                fill
                sizes={sizes}
                placeholder="blur"
                className={`object-cover ${imageClassName ?? ""}`}
              />
            </div>
          ))}
          {/* Name and Location floating Card */}
          <div className="absolute right-0 bottom-[4%] z-30 flex items-center gap-2 rounded-xl bg-white p-2 shadow-xl ring-1 shadow-slate-900/10 ring-slate-100 sm:bottom-[10%] sm:gap-3 sm:p-3">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 sm:h-10 sm:w-10"
            >
              📍
            </span>
            <div>
              <p className="text-navy text-xs font-semibold sm:text-sm">
                Premià de Mar · Barcelona
              </p>
              <p className="text-[11px] text-slate-500 sm:text-xs">Álbum · 9 al 18 de junio</p>
            </div>
          </div>
        </div>

        {/* Text Container */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            Por qué existe
          </p>
          <h2 className="text-navy mt-3 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
            Un lugar propio para los recuerdos de cada viaje
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {branding.appName} nació de una necesidad simple: compartir las fotos y videos de un
            viaje sin que pierdan calidad y sin depender de Google Drive.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Hay un único administrador —vos— que sube y ordena todo en álbumes. Tu familia y amigos
            reciben un enlace y entran directo a una galería de solo lectura, sin formularios ni
            registros.
          </p>
          {/* Comparison Between common apps and this one Cards Container */}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {COMPARISONS.map(
              ({ id, title, description, cardClassName, titleClassName, descriptionClassName }) => (
                <li key={id} className={`rounded-2xl p-5 ${cardClassName}`}>
                  <p className={`text-xs font-bold tracking-wider uppercase ${titleClassName}`}>
                    {title}
                  </p>
                  <p className={`mt-2 text-sm leading-relaxed ${descriptionClassName}`}>
                    {description}
                  </p>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DescriptionSection;
