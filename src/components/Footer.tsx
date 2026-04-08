import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-brand-100/80 bg-surface-soft dark:border-white/10 dark:bg-[#100d15]">
      <div className="container-nova py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo-nova.png"
                alt="Logo Nova"
                className="h-14 w-14 rounded-full object-contain"
              />
              <div>
                <p className="font-display text-3xl text-brand-700 dark:text-brand-200">
                  Nova
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-accent-700 dark:text-accent-300">
                  Aprende sin límites, crea sin fronteras
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md">
              Un atelier educativo en Buga donde la educación se vive con
              sensibilidad, creatividad, acompañamiento humano y propósito.
            </p>
          </div>

          <div>
            <h3 className="text-2xl">Navegación</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link href="#filosofia" className="hover:text-brand-600 dark:hover:text-brand-200">
                Filosofía
              </Link>
              <Link href="#metodologias" className="hover:text-brand-600 dark:hover:text-brand-200">
                Metodologías
              </Link>
              <Link href="#servicios" className="hover:text-brand-600 dark:hover:text-brand-200">
                Servicios
              </Link>
              <Link href="#galeria" className="hover:text-brand-600 dark:hover:text-brand-200">
                Galería
              </Link>
              <Link href="#contacto" className="hover:text-brand-600 dark:hover:text-brand-200">
                Contacto
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-2xl">Contacto</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p>Calle Quinta #5-10, Guadalajara de Buga</p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/573054505758"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 hover:text-brand-600 dark:text-brand-200"
                >
                  305 450 57 58
                </a>
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600 dark:hover:text-brand-200"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600 dark:hover:text-brand-200"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-100/80 pt-6 text-sm text-ink-soft dark:border-white/10 dark:text-white/50">
          © {new Date().getFullYear()} Centro Pedagógico Nova. Todos los derechos
          reservados.
        </div>
      </div>
    </footer>
  );
}