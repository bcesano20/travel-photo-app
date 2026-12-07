"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";

import { branding } from "@/helpers/branding";
import { ROUTES } from "@/helpers/constants";

// Each href matches the id of a landing section.
const NAV_LINKS = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#compartir", label: "Compartir" },
];

const loginClassName = "btn-primary text-center font-semibold whitespace-nowrap";

const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setIsOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && isOpen) {
      closeMenu();
      toggleRef.current?.focus(); // The focused link is about to be hidden.
    }
  };

  return (
    <div className="md:hidden" onKeyDown={handleKeyDown}>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setIsOpen((open) => !open)}
        className="text-navy -mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-100"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="h-6 w-6"
        >
          <path d={isOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>

      {/* Positioned against the sticky <header>, so it drops down across the full width */}
      <nav
        id="mobile-menu"
        hidden={!isOpen}
        aria-label="Menú principal"
        className="absolute inset-x-0 top-full border-b border-slate-200 bg-white px-4 pb-4 shadow-lg"
      >
        <ul>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href} className="border-b border-slate-100">
              <a href={href} onClick={closeMenu} className="block py-3 text-slate-700">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <Link
          href={ROUTES.LOGIN}
          onClick={closeMenu}
          className={`${loginClassName} mt-4 block hover:scale-105`}
        >
          Iniciar sesión
        </Link>
      </nav>
    </div>
  );
};

const LandingHeader = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-300 items-center justify-between gap-4 px-4 sm:px-6 md:h-20">
        {/* Logo Container */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/travel-photo-logo.svg" alt="" width={40} height={40} />
          <span className="text-navy text-lg font-bold whitespace-nowrap">{branding.appName}</span>
        </Link>

        {/* Links: from 768px up */}
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-6 lg:gap-9">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="hover:text-navy text-sm whitespace-nowrap text-slate-600 transition lg:text-base"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Button Container: from 768px up */}
        <div className="hidden md:block">
          <Link href={ROUTES.LOGIN} className={`${loginClassName} inline-block hover:scale-110`}>
            Iniciar sesión
          </Link>
        </div>

        {/* Below 768px */}
        <HamburgerMenu />
      </div>
    </header>
  );
};

export default LandingHeader;
