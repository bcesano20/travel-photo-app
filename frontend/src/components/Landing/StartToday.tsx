import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import { brazil, patagonia3, scotland } from "@/assets";
import { ROUTES } from "@/helpers/constants";

interface StackedPhotosInterface {
  id: string;
  image: StaticImageData;
  frameClassName: string;
  sizes: string;
}

// Drawn back to front: later frames sit on top of the earlier ones.
const STACKED_PHOTOS: StackedPhotosInterface[] = [
  {
    id: "scotland",
    image: scotland,
    frameClassName: "top-[11%] left-0 aspect-square w-[43%] -rotate-8",
    sizes: "170px",
  },
  {
    id: "brazil",
    image: brazil,
    frameClassName: "top-[2%] right-0 aspect-4/3 w-[59%] rotate-6",
    sizes: "230px",
  },
  {
    id: "patagonia",
    image: patagonia3,
    frameClassName: "bottom-0 left-[21%] aspect-4/3 w-[60%] -rotate-1",
    sizes: "230px",
  },
];

const StartTodaySection = () => {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-24">
      {/* Dark Blue background */}
      <div className="bg-navy mx-auto grid max-w-300 items-center gap-12 rounded-3xl px-6 py-12 sm:px-12 lg:grid-cols-[3fr_2fr] lg:p-20">
        {/* Text Container */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            Empezá hoy
          </p>
          <h2 className="mt-3 text-3xl leading-tight font-bold text-white sm:text-4xl xl:text-5xl">
            Tu próximo viaje merece algo más que una carpeta compartida
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Creá tu primer álbum, subí tus favoritos y mandá el enlace. Así de simple.
          </p>
          {/* Button Container */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={ROUTES.LOGIN}
              className="btn-primary px-6 py-3 text-center text-base shadow-lg shadow-orange-500/30"
            >
              Comenzar Experiencia
            </Link>
          </div>
        </div>

        {/* Sample Images Container Overlapping (decorative) */}
        <div aria-hidden="true" className="relative mx-auto aspect-13/10 w-full max-w-96">
          {STACKED_PHOTOS.map(({ id, image, frameClassName, sizes }) => (
            <div
              key={id}
              className={`absolute overflow-hidden rounded-xl border-4 border-white bg-white shadow-2xl shadow-black/40 ${frameClassName}`}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes={sizes}
                placeholder="blur"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StartTodaySection;
