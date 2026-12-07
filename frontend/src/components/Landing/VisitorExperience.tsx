import Image from "next/image";

import { premiaDeMar1 } from "@/assets";

const VISITOR_FEATURES = [
  {
    id: "grid",
    icon: "🖼️",
    title: "Galería en grilla",
    description: "Miniaturas livianas que cargan rápido, incluso en álbumes enormes.",
  },
  {
    id: "viewer",
    icon: "⛶",
    title: "Visor a pantalla completa",
    description: "Navegación con flechas del teclado y reproducción de videos en el mismo visor.",
  },
  {
    id: "password",
    icon: "🔐",
    title: "Acceso protegido",
    description: "Si el enlace tiene contraseña, se pide una sola vez antes de entrar.",
  },
];

// Full-screen viewer of the shared gallery, as seen on a large screen.
const ViewerMock = () => (
  <div className="relative aspect-3/2 w-full overflow-hidden rounded-2xl bg-black shadow-2xl shadow-black/40 min-[700px]:absolute min-[700px]:top-0 min-[700px]:right-0">
    <span className="absolute top-2 right-4 text-xl text-white/80">✕</span>
    <span className="absolute top-1/2 right-4 -translate-y-1/2 text-3xl text-white/70">›</span>
    <div className="absolute inset-x-[12%] inset-y-[10%] overflow-hidden rounded">
      <Image
        src={premiaDeMar1}
        alt=""
        fill
        sizes="(min-width: 700px) 460px, 76vw"
        placeholder="blur"
        className="object-cover"
      />
    </div>
    <p className="absolute right-[12%] bottom-[2%] text-[11px] text-white/60 sm:text-xs">
      14 / 160 · Premià de Mar
    </p>
  </div>
);

// Password screen of a protected link, as seen on a phone.
const PhoneMock = () => (
  <div className="relative z-10 mx-auto mt-6 flex w-60 flex-col overflow-hidden rounded-[2.25rem] border-9 border-gray-900 bg-white shadow-2xl shadow-black/40 min-[700px]:absolute min-[700px]:top-[11%] min-[700px]:left-0 min-[700px]:mt-0 min-[700px]:h-[89%] min-[700px]:w-[42%]">
    {/* Notch */}
    <span className="absolute top-0 left-1/2 h-5 w-2/5 -translate-x-1/2 rounded-b-2xl bg-gray-900" />
    <div className="flex min-h-0 flex-1 flex-col items-center px-4 pt-10 pb-4 text-center">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xl">
        🔒
      </span>
      <p className="text-navy mt-3 [font-family:var(--font-heading)] text-base font-bold lg:text-lg">
        Álbum protegido
      </p>
      <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
        Ingresá la contraseña que te compartieron para ver “Premià de Mar”.
      </p>
      <span className="mt-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-left text-xs tracking-widest text-slate-400">
        ••••••••
      </span>
      <span className="mt-2 w-full rounded-lg bg-orange-500 py-2 text-xs font-semibold text-white shadow-lg shadow-orange-500/30">
        Ver álbum
      </span>
      {/* Blurred preview: the photos stay hidden until the password is entered */}
      <div className="relative mt-4 h-24 w-full overflow-hidden rounded-lg min-[700px]:h-auto min-[700px]:min-h-0 min-[700px]:flex-1">
        <Image
          src={premiaDeMar1}
          alt=""
          fill
          sizes="220px"
          className="scale-110 object-cover blur-[3px]"
        />
      </div>
    </div>
  </div>
);

const VisitorExperienceSection = () => {
  return (
    <section id="compartir" className="bg-navy scroll-mt-16 md:scroll-mt-20">
      <div className="mx-auto grid max-w-300 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Text Container */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            Para quien recibe el enlace
          </p>
          <h2 className="mt-3 text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">
            Abrir el enlace y empezar a viajar
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Del otro lado no hay registros ni descargas obligatorias: una galería limpia en grilla,
            que se ve igual de bien en el celular que en una pantalla grande.
          </p>
          {/* Feature list with icon */}
          <ul className="mt-8 space-y-5">
            {VISITOR_FEATURES.map(({ id, icon, title, description }) => (
              <li key={id} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg text-white"
                >
                  {icon}
                </span>
                <div>
                  <p className="text-base font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-400">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Sample Images Container: stacked on mobile, overlapped from 700px */}
        <div
          role="img"
          aria-label="La galería compartida en una pantalla grande y la pantalla de contraseña en un celular"
          className="relative mx-auto w-full max-w-150 min-[700px]:aspect-10/9"
        >
          {/* Desktop view (behind mobile) */}
          <ViewerMock />
          {/* Mobile View */}
          <PhoneMock />
        </div>
      </div>
    </section>
  );
};

export default VisitorExperienceSection;
