export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-nova-hero" />

      <div className="container-nova section-space grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <span className="eyebrow">
            Educación sensible · creativa · humana
          </span>

          <h1 className="max-w-4xl text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            Un espacio donde aprender se siente cercano, artístico y transformador.
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg">
            En Centro Pedagógico Nova acompañamos a niños, jóvenes, adultos y
            adultos mayores desde una pedagogía emocional, personalizada y
            profundamente humana.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contacto" className="btn-primary">
              Solicitar información
            </a>
            <a href="#servicios" className="btn-secondary">
              Ver programas
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card-nova p-4">
              <p className="text-sm font-semibold text-brand-700 dark:text-brand-200">
                Atención personalizada
              </p>
            </div>
            <div className="card-nova p-4">
              <p className="text-sm font-semibold text-brand-700 dark:text-brand-200">
                Metodologías activas
              </p>
            </div>
            <div className="card-nova p-4">
              <p className="text-sm font-semibold text-brand-700 dark:text-brand-200">
                Experiencia multigeneracional
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="card-nova rounded-[32px] p-6 sm:p-8">
            <div className="relative mx-auto aspect-square max-w-[420px] rounded-full bg-gradient-to-br from-brand-100 via-white to-accent-100 p-6 dark:from-brand-900/40 dark:via-white/5 dark:to-accent-900/30">
              <img
                src="/logo-nova.png"
                alt="Logo de Centro Pedagógico Nova"
                className="h-full w-full object-contain drop-shadow-[0_20px_40px_rgba(143,87,194,0.18)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}