import Hero from "@/components/Hero";
import Section from "@/components/Section";
import WhatsAppButton from "@/components/WhatsAppButton";

const services = [
  {
    title: "Niños y jóvenes",
    items: [
      "Refuerzos académicos personalizados",
      "Matemáticas",
      "Programa “Jugando aprendemos inglés”",
      "Pintura, dibujo y artes",
      "Desarrollo de lectoescritura",
    ],
  },
  {
    title: "Adultos",
    items: [
      "Clases de inglés",
      "Danza y expresión corporal",
      "Procesos creativos y expresión personal",
    ],
  },
  {
    title: "Adultos mayores",
    items: [
      "Alfabetización y lectoescritura",
      "Manualidades",
      "Danza adaptada",
      "Espacios de integración y entretenimiento",
    ],
  },
];

const methodologies = [
  {
    title: "Diagnóstico profundo",
    text: "Comprendemos cada ritmo, necesidad y potencial antes de diseñar el acompañamiento pedagógico.",
  },
  {
    title: "Gamificación",
    text: "Transformamos el aprendizaje en una experiencia dinámica, activa y motivadora.",
  },
  {
    title: "Trabajo por proyectos",
    text: "Promovemos pensamiento crítico, creatividad y autonomía a través de experiencias significativas.",
  },
  {
    title: "Estaciones de aprendizaje",
    text: "Creamos recorridos pedagógicos flexibles, sensibles y adaptados al modo en que cada persona aprende.",
  },
  {
    title: "Experiencias creativas",
    text: "Picnics literarios, cine foros, teatro y encuentros artísticos que enriquecen el vínculo con el saber.",
  },
  {
    title: "Acompañamiento emocional",
    text: "Cuidamos la dimensión humana del aprendizaje para construir confianza, motivación y bienestar.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        id="filosofia"
        eyebrow="Nuestra esencia"
        title="Una propuesta educativa que honra el ritmo, el vínculo y la sensibilidad"
        copy="Nova no nace para parecer una academia tradicional. Nace como un espacio cálido, artístico y profesional donde el aprendizaje se vive con curiosidad, respeto y conexión humana."
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="card-nova p-7 sm:p-8">
            <h3 className="text-3xl">Filosofía pedagógica</h3>
            <ul className="mt-5 space-y-3 text-sm sm:text-base text-ink-soft dark:text-white/75">
              <li>• Modelo humanista centrado en el estudiante</li>
              <li>• Respeto por el ritmo individual</li>
              <li>• Vínculo pedagógico y conexión emocional sana</li>
              <li>• Fomento del pensamiento crítico y del “cómo pensar”</li>
              <li>• Aprendizaje como disfrute, no como tortura</li>
            </ul>
          </div>

          <div className="card-nova bg-nova-soft p-7 sm:p-8">
            <h3 className="text-3xl">Lo que queremos provocar</h3>
            <p className="mt-5">
              Queremos que cada familia sienta que aquí hay un lugar donde sus
              hijos pueden aprender con alegría, confianza y profundidad.
              Queremos que adultos y adultos mayores encuentren un espacio digno,
              estimulante y bello para seguir creciendo.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="metodologias"
        eyebrow="Cómo acompañamos"
        title="Metodologías activas con intención pedagógica y sensibilidad real"
        copy="No usamos metodologías como una tendencia visual. Las usamos como herramientas vivas para despertar interés, construir autonomía y fortalecer el vínculo con el aprendizaje."
        className="bg-white/40 dark:bg-white/[0.02]"
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {methodologies.map((method) => (
            <article key={method.title} className="card-nova p-6">
              <h3 className="text-2xl">{method.title}</h3>
              <p className="mt-3 text-sm sm:text-base">{method.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="servicios"
        eyebrow="Programas"
        title="Experiencias formativas para distintas etapas de la vida"
        copy="Cada línea de servicio está diseñada para responder con calidad, cercanía y creatividad a diferentes momentos del desarrollo humano."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="card-nova p-7">
              <h3 className="text-3xl">{service.title}</h3>
              <ul className="mt-5 space-y-3 text-sm sm:text-base text-ink-soft dark:text-white/75">
                {service.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="storytelling"
        eyebrow="Nuestra atmósfera"
        title="Más que clases: un lugar para descubrir, expresarse y sentirse acompañado"
        copy="Desde una casa patrimonial en Buga, Nova propone una experiencia educativa íntima, inspiradora y distinta. Aquí la educación no se reduce a contenido: se convierte en encuentro, exploración y bienestar."
        className="bg-white/40 dark:bg-white/[0.02]"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
          <div className="card-nova p-8">
            <p className="text-lg sm:text-xl leading-8 text-ink dark:text-white/85">
              Aprender puede ser una experiencia bella. Puede estar atravesada
              por el arte, el lenguaje, el juego, la observación y la escucha.
              Ese es el corazón de Nova.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card-nova p-6">
              <h3 className="text-2xl">Cercanía</h3>
              <p className="mt-3 text-sm sm:text-base">
                Acompañamiento real, vínculos sanos y atención auténticamente personalizada.
              </p>
            </div>
            <div className="card-nova p-6">
              <h3 className="text-2xl">Creatividad</h3>
              <p className="mt-3 text-sm sm:text-base">
                Arte, movimiento, lectura, juego y experiencias pedagógicas con sensibilidad.
              </p>
            </div>
            <div className="card-nova p-6">
              <h3 className="text-2xl">Confianza</h3>
              <p className="mt-3 text-sm sm:text-base">
                Un entorno profesional, cálido y serio para familias que buscan algo diferente.
              </p>
            </div>
            <div className="card-nova p-6">
              <h3 className="text-2xl">Transformación</h3>
              <p className="mt-3 text-sm sm:text-base">
                Procesos que fortalecen autonomía, autoestima y relación positiva con el aprendizaje.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="galeria"
        eyebrow="Galería"
        title="Una identidad visual sensible, creativa y profundamente humana"
        copy="Aquí puedes reemplazar estos espacios por fotografías reales del lugar, talleres, materiales y momentos pedagógicos."
      >
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            "Talleres artísticos",
            "Lectura y creatividad",
            "Aprendizaje personalizado",
            "Espacios cálidos",
            "Juego y exploración",
            "Procesos multigeneracionales",
            "Casa patrimonial",
            "Comunidad Nova",
          ].map((label, index) => (
            <div
              key={label}
              className={`card-nova flex aspect-[0.95/1] items-end overflow-hidden p-4 ${
                index % 3 === 0 ? "bg-brand-50 dark:bg-brand-900/10" : ""
              } ${index % 3 === 1 ? "bg-accent-50 dark:bg-accent-900/10" : ""}`}
            >
              <p className="text-sm font-semibold text-brand-700 dark:text-brand-200">
                {label}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <section className="section-space">
        <div className="container-nova">
          <div className="card-nova overflow-hidden bg-gradient-to-r from-brand-600 to-accent-600 p-8 text-white sm:p-10">
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                  Conversemos
                </p>
                <h2 className="mt-3 font-display text-4xl leading-tight text-white sm:text-5xl">
                  Si estás buscando una experiencia educativa distinta, Nova puede ser ese lugar.
                </h2>
                <p className="mt-4 max-w-2xl text-white/85">
                  Escríbenos y te ayudamos a encontrar el programa adecuado según
                  la etapa, necesidad e interés de cada persona.
                </p>
              </div>

              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:bg-white/90"
              >
                Solicitar información
              </a>
            </div>
          </div>
        </div>
      </section>

      <Section
        id="contacto"
        eyebrow="Contacto"
        title="Hablemos de la experiencia que quieres construir"
        copy="Cuéntanos qué estás buscando y te orientamos con cercanía, claridad y calidez."
        className="bg-white/40 dark:bg-white/[0.02]"
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="card-nova p-7 sm:p-8">
            <h3 className="text-3xl">Información de contacto</h3>
            <div className="mt-5 space-y-4 text-sm sm:text-base">
              <p>
                <strong className="text-brand-700 dark:text-brand-200">Dirección:</strong>{" "}
                Calle Quinta #5-10, Guadalajara de Buga
              </p>
              <p>
                <strong className="text-brand-700 dark:text-brand-200">WhatsApp:</strong>{" "}
                305 450 57 58
              </p>
              <p>
                <strong className="text-brand-700 dark:text-brand-200">Redes:</strong>{" "}
                Centro Pedagógico Nova en Facebook e Instagram
              </p>
            </div>
          </div>

          <form className="card-nova p-7 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="nombre" className="mb-2 block text-sm font-semibold text-brand-700 dark:text-brand-200">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  className="input-nova"
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="telefono" className="mb-2 block text-sm font-semibold text-brand-700 dark:text-brand-200">
                  Teléfono
                </label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  placeholder="Tu número"
                  className="input-nova"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-brand-700 dark:text-brand-200">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tunombre@correo.com"
                  className="input-nova"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="mensaje" className="mb-2 block text-sm font-semibold text-brand-700 dark:text-brand-200">
                  ¿Qué te gustaría conocer?
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  placeholder="Cuéntanos si buscas refuerzo académico, inglés, arte, lectoescritura o acompañamiento para otra etapa de vida."
                  className="input-nova resize-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="btn-primary">
                Enviar mensaje
              </button>
              <a
                href="https://wa.me/573054505758"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </form>
        </div>
      </Section>

      <WhatsAppButton />
    </>
  );
}