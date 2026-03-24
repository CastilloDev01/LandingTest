const pilares = [
  {
    titulo: "Rapidez real",
    descripcion:
      "Una base lista para iterar sin arrastrar complejidad innecesaria. Ideal para validar ideas y moverlas a producción rápido.",
  },
  {
    titulo: "Diseño sobrio",
    descripcion:
      "Interfaz limpia, mucho aire, jerarquía tipográfica fuerte y una estructura inspirada en documentación moderna.",
  },
  {
    titulo: "Código mantenible",
    descripcion:
      "Componentes simples, secciones claras y una base preparada para crecer sin convertirse en desorden.",
  },
];

const pasos = [
  "Se define una propuesta clara y una sola acción principal.",
  "Se construye una interfaz rápida con Next.js y Tailwind CSS.",
  "Se deja una base lista para versionar, desplegar y seguir iterando.",
];

const faqs = [
  {
    pregunta: "¿Qué es landing-test?",
    respuesta:
      "Es una landing de prueba pensada para validar flujo, diseño y velocidad de ejecución dentro del workspace antes de publicarla en git o GitHub.",
  },
  {
    pregunta: "¿Por qué Next.js + Tailwind?",
    respuesta:
      "Porque permite construir interfaces rápidas, modernas y fáciles de mantener, con una estructura sólida desde el día uno.",
  },
  {
    pregunta: "¿Esta base sirve para proyectos reales?",
    respuesta:
      "Sí. Aunque empieza como prueba, la estructura se puede convertir en una landing real, una documentación ligera o la web inicial de un producto.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#111111]">
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-8 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black text-sm font-semibold text-white shadow-sm">
                LT
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[-0.02em]">landing-test</p>
                <p className="text-xs text-black/55">Base de prueba para lanzamientos rápidos</p>
              </div>
            </div>
            <nav className="hidden items-center gap-6 text-sm text-black/60 md:flex">
              <a href="#valor" className="transition hover:text-black">
                Valor
              </a>
              <a href="#proceso" className="transition hover:text-black">
                Proceso
              </a>
              <a href="#faq" className="transition hover:text-black">
                FAQ
              </a>
            </nav>
          </header>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-end">
            <div className="max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-xs font-medium text-black/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Proyecto inicial listo para iterar
              </div>
              <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-balance sm:text-6xl lg:text-7xl">
                Una landing sobria, rápida y lista para convertirse en producto.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-black/65 sm:text-xl">
                Esta base está pensada para validar ideas en español con una experiencia visual limpia,
                moderna y enfocada en claridad. Menos ruido, mejor estructura y una ejecución más rápida.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#valor"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-black/85"
                >
                  Explorar la propuesta
                </a>
                <a
                  href="#faq"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-medium text-black transition hover:border-black/20 hover:bg-black/[0.02]"
                >
                  Ver preguntas frecuentes
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,0.02),0_16px_40px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between border-b border-black/5 pb-4">
                <div>
                  <p className="text-sm font-semibold">Estado del proyecto</p>
                  <p className="text-sm text-black/55">Bootstrap ya generado en workspace</p>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  Activo
                </span>
              </div>
              <div className="mt-5 space-y-4 text-sm text-black/70">
                <div className="flex items-start justify-between gap-4 rounded-2xl border border-black/5 bg-[#fafafa] px-4 py-3">
                  <span>Framework</span>
                  <span className="font-medium text-black">Next.js App Router</span>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-2xl border border-black/5 bg-[#fafafa] px-4 py-3">
                  <span>Estilos</span>
                  <span className="font-medium text-black">Tailwind CSS</span>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-2xl border border-black/5 bg-[#fafafa] px-4 py-3">
                  <span>Idioma</span>
                  <span className="font-medium text-black">Español</span>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-2xl border border-black/5 bg-[#fafafa] px-4 py-3">
                  <span>Estilo visual</span>
                  <span className="font-medium text-black">Inspirado en docs modernas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="valor" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/45">Propuesta</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
            Diseñada para comunicar valor antes de complicar el stack.
          </h2>
          <p className="mt-4 text-lg leading-8 text-black/65">
            El objetivo no es solo que se vea bien. El objetivo es tener una base clara, fácil de adaptar,
            lista para conectar con producto, documentación o una página comercial real.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pilares.map((pilar) => (
            <article
              key={pilar.titulo}
              className="rounded-3xl border border-black/10 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
            >
              <h3 className="text-xl font-semibold tracking-[-0.03em]">{pilar.titulo}</h3>
              <p className="mt-3 text-base leading-7 text-black/65">{pilar.descripcion}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="proceso" className="border-y border-black/5 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/45">Proceso</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              Un flujo simple para lanzar más rápido.
            </h2>
            <p className="mt-4 text-lg leading-8 text-black/65">
              Esta primera versión está pensada como punto de partida. La base técnica queda lista para
              evolucionar con componentes, contenido, animaciones o integración a despliegue cuando toque.
            </p>
          </div>

          <div className="space-y-4">
            {pasos.map((paso, index) => (
              <div
                key={paso}
                className="flex gap-4 rounded-3xl border border-black/10 bg-[#fafafa] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                  0{index + 1}
                </div>
                <p className="pt-1 text-base leading-7 text-black/70">{paso}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/45">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
            Preguntas rápidas sobre esta base.
          </h2>
        </div>

        <div className="mt-12 grid gap-4">
          {faqs.map((item) => (
            <article key={item.pregunta} className="rounded-3xl border border-black/10 bg-white p-6">
              <h3 className="text-lg font-semibold tracking-[-0.03em]">{item.pregunta}</h3>
              <p className="mt-3 max-w-3xl text-base leading-7 text-black/65">{item.respuesta}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
