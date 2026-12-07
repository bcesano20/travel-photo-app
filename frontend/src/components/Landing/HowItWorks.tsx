import Image from "next/image";
import type { ReactNode } from "react";

import { brazil, patagonia3, premiaDeMar1, premiaDeMar3, scotland } from "@/assets";

// ---------- Mock-ups (decorative: each one is wrapped in role="img" by its step) ----------

const UPLOADED_PHOTOS = [
  { id: "photo-1", image: patagonia3 },
  { id: "photo-2", image: premiaDeMar3 },
  { id: "photo-3", image: scotland },
  { id: "photo-4", image: brazil },
  { id: "photo-5", image: premiaDeMar1 },
];

const TOTAL_FILES = 8;
const UPLOADED_PERCENT = Math.floor((UPLOADED_PHOTOS.length / TOTAL_FILES) * 100);

const fieldClassName = "block truncate rounded-lg border border-slate-200 px-3 py-2 text-xs";
const mockButtonClassName =
  "rounded-lg bg-orange-500 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-orange-500/30";

const NewAlbumMock = () => (
  <>
    <p className="text-navy [font-family:var(--font-heading)] text-base font-bold">Nuevo álbum</p>
    <span className={`${fieldClassName} text-navy mt-3`}>Japón en primavera</span>
    <div className="mt-2 grid grid-cols-2 gap-2 min-[700px]:grid-cols-1 lg:grid-cols-2">
      <span className={`${fieldClassName} text-slate-400`}>02/04/2026</span>
      <span className={`${fieldClassName} text-slate-400`}>15/04/2026</span>
    </div>
    <div className="mt-auto flex justify-end pt-3">
      <span className={mockButtonClassName}>Crear</span>
    </div>
  </>
);

const UploadMock = () => (
  <>
    <div className="grid grid-cols-4 gap-1.5">
      {UPLOADED_PHOTOS.map(({ id, image }) => (
        <div key={id} className="relative aspect-square overflow-hidden rounded-md">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 700px) 80px, 22vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      ))}
      {/* Empty slots for the files still pending */}
      {Array.from({ length: TOTAL_FILES - UPLOADED_PHOTOS.length }, (_, index) => (
        <div key={index} className="aspect-square rounded-md bg-neutral-100" />
      ))}
    </div>
    <div className="mt-auto pt-3">
      <div className="flex justify-between text-xs text-slate-500">
        <span>
          {UPLOADED_PHOTOS.length} de {TOTAL_FILES} archivos
        </span>
        <span>{UPLOADED_PERCENT}%</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-orange-500"
          style={{ width: `${UPLOADED_PERCENT}%` }}
        />
      </div>
    </div>
  </>
);

const ShareLinkMock = () => (
  <>
    <p className="text-navy text-xs font-bold">Enlace del álbum</p>
    <span className={`${fieldClassName} mt-2 text-slate-500`}>travelphoto.app/gallery/a9F…xQ</span>
    <div className="mt-2 flex flex-wrap gap-2">
      <span className="text-navy rounded-full border border-slate-200 px-3 py-1 text-xs">
        🔒 Contraseña
      </span>
      <span className="text-navy rounded-full border border-slate-200 px-3 py-1 text-xs">
        ⏳ 30 días
      </span>
    </div>
    <div className="mt-auto flex justify-end pt-3">
      <span className={mockButtonClassName}>Copiar enlace</span>
    </div>
  </>
);

// ---------- Steps ----------

interface Step {
  id: string;
  title: string;
  description: string;
  mock: ReactNode;
  mockLabel: string;
  isHighlighted?: boolean;
}

// The array order is the step order: the circle number comes from the index.
const STEPS: Step[] = [
  {
    id: "create",
    title: "Creá un álbum",
    description: "Ponele nombre al viaje, elegí la portada y las fechas.",
    mock: <NewAlbumMock />,
    mockLabel: "Formulario de un álbum nuevo: Japón en primavera, del 2 al 15 de abril",
  },
  {
    id: "upload",
    title: "Subí fotos y videos",
    description: "Arrastrá todo de una vez; las miniaturas se generan solas.",
    mock: <UploadMock />,
    mockLabel: "Subida en curso: 5 de 8 archivos",
    isHighlighted: true,
  },
  {
    id: "share",
    title: "Compartí el enlace",
    description: "Mandalo por WhatsApp o mail. Tus seres queridos ya pueden verlo.",
    mock: <ShareLinkMock />,
    mockLabel: "Enlace del álbum con contraseña y 30 días de vigencia",
  },
];

const HowItWorksSection = () => {
  return (
    // The id is the target of the "Ver cómo funciona" link in the hero.
    <section id="como-funciona" className="scroll-mt-16 bg-white md:scroll-mt-20">
      <div className="mx-auto max-w-300 px-4 py-16 sm:px-6 lg:py-24">
        {/* Text and Title Container */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            Cómo funciona
          </p>
          <h2 className="text-navy mt-3 text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
            Del viaje a la galería en tres pasos
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Vos te ocupás de elegir los momentos. La app se encarga del resto.
          </p>
        </div>

        {/* Chronological line of steps: 1 column on mobile, 3 columns from 700px */}
        <ol className="mt-12 grid grid-cols-1 gap-12 min-[700px]:grid-cols-3 min-[700px]:gap-6 lg:mt-16 lg:gap-20">
          {STEPS.map(({ id, title, description, mock, mockLabel, isHighlighted }, index) => (
            <li key={id} className="relative flex flex-col items-center text-center">
              {/* Dashed connector to the next step: vertical on mobile, horizontal from 700px */}
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-full left-1/2 h-12 border-l-2 border-dashed border-[#a9c9dd] min-[700px]:top-8 min-[700px]:h-0 min-[700px]:w-[calc(100%+1.5rem)] min-[700px]:border-t-2 min-[700px]:border-l-0 lg:w-[calc(100%+5rem)]"
                />
              )}
              {/* Rounded Number. Hidden from screen readers: the <ol> already numbers the steps. */}
              <span
                aria-hidden="true"
                className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 [font-family:var(--font-heading)] text-2xl font-bold ${
                  isHighlighted
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "text-navy border-[#a9c9dd] bg-white"
                }`}
              >
                {index + 1}
              </span>
              {/* Description of the step */}
              <h3 className="text-navy mt-6 text-xl font-bold lg:text-2xl">{title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 sm:text-base">
                {description}
              </p>
              {/* Sample mock up */}
              <div className="mt-6 flex w-full max-w-sm flex-1 flex-col">
                <div
                  role="img"
                  aria-label={mockLabel}
                  className="flex flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xl shadow-slate-900/10"
                >
                  {mock}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorksSection;
