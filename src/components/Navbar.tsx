"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#metodologias", label: "Metodologías" },
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("nova-theme");
    if (savedTheme === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("nova-theme", dark ? "dark" : "light");
  }, [dark, mounted]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-nova pt-4">
        <div className="flex items-center justify-between rounded-full border border-brand-100/70 bg-white/75 px-4 py-3 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-[#120f18]/75">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <img
              src="/logo-nova.png"
              alt="Centro Pedagógico Nova"
              className="h-11 w-11 shrink-0 rounded-full object-contain"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-2xl leading-none text-brand-700 dark:text-brand-200">
                Nova
              </p>
              <p className="hidden text-[11px] uppercase tracking-[0.18em] text-accent-700 dark:text-accent-300 sm:block">
                Atelier educativo
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink transition hover:text-brand-600 dark:text-white/80 dark:hover:text-brand-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              className="rounded-full border border-brand-100 px-3 py-2 text-xs font-semibold text-brand-700 transition hover:bg-brand-50 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
              aria-label="Cambiar tema"
            >
              {dark ? "Light" : "Dark"}
            </button>

            <Link href="#contacto" className="btn-primary hidden sm:inline-flex">
              Agenda una visita
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="rounded-full border border-brand-100 p-2 text-brand-700 transition hover:bg-brand-50 dark:border-white/10 dark:text-white dark:hover:bg-white/5 lg:hidden"
              aria-label="Abrir menú"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-3 rounded-[28px] border border-brand-100/70 bg-white/95 p-4 shadow-soft dark:border-white/10 dark:bg-[#16121d]/95 lg:hidden">
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-3 text-sm font-medium text-ink transition hover:bg-brand-50 dark:text-white/80 dark:hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contacto"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2"
              >
                Quiero información
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}