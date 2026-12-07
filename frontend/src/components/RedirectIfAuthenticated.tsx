"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/helpers/constants";
import { isAuthenticated } from "@/helpers/auth";

// Renders nothing: its only job is to send a logged-in owner to the admin panel.
// The token lives in localStorage, which the server can't read, so this has to run
// in the browser. That keeps the landing page itself a server-rendered component.
export default function RedirectIfAuthenticated() {
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace(ROUTES.ADMIN);
    }
  }, [router]);

  return null;
}
