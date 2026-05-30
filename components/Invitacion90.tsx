import Image from "next/image";

type Props = {
  nombre?: string;
  fotoSrc?: string;
  backgroundSrc?: string;
};

export default function Invitacion90({
  nombre = "Estimado/a invitado/a",
  fotoSrc = "/FotoJuana.png",
  backgroundSrc = "/FondoRosas.png",
}: Props) {
  const waMessage = encodeURIComponent(
    "Hola, soy [tu nombre]. Confirmo asistencia a la celebración del 90.º aniversario de Juana Silva Olvera el 20/06/2026. Gracias."
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4efe7]">
      <Image
        src={backgroundSrc}
        alt="Fondo de rosas"
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.9),rgba(255,255,255,0.76)_38%,rgba(244,239,231,0.92)_100%)]" />
      <div className="absolute inset-0 bg-linear-to-b from-white/10 via-transparent to-black/5" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-6 sm:px-6 md:px-8 md:py-8">
        <article className="relative w-full overflow-hidden rounded-[30px] border border-white/70 bg-white/82 shadow-[0_20px_70px_rgba(0,0,0,0.12)] backdrop-blur-md">
          <div className="pointer-events-none absolute right-0 top-0 w-40 opacity-70 md:w-56">
            <svg viewBox="0 0 200 120" className="h-auto w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0" stopColor="#f7ede0" />
                  <stop offset="1" stopColor="#efe6d9" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="#e6d9c6" strokeWidth="1.2">
                <path d="M10 100 C40 20, 100 20, 140 80" stroke="#e2cfa8" />
              </g>
              <g transform="translate(20,8)" fill="#f6f0e9">
                <ellipse cx="80" cy="20" rx="58" ry="18" fill="url(#g)" />
              </g>
            </svg>
          </div>

          <div className="grid min-h-[82vh] grid-cols-1 gap-0 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <div className="flex items-center justify-center p-6 sm:p-8 md:p-10">
              <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-10 border-[#efe7d7] bg-[#f6efe6] shadow-sm sm:h-44 sm:w-44 md:h-52 md:w-52">
                <Image src={fotoSrc} alt="Retrato" width={520} height={520} className="h-full w-full object-cover" />
              </div>
            </div>

            <div className="flex flex-col justify-center px-6 pb-7 pt-0 sm:px-8 md:px-10 md:py-10">
              <p className="text-[0.70rem] uppercase tracking-[0.42em] text-[#84735d] sm:text-xs">Celebrando la vida</p>
              <h1 className="mt-2 font-serif text-2xl font-semibold leading-tight text-[#2f2a24] sm:text-3xl md:text-4xl">
                Juana Silva Olvera
              </h1>
              <p className="mt-1 text-sm font-semibold text-[#9c7a3d] sm:text-base">Sus 90 años</p>
              <p className="mt-4 font-serif text-xl leading-tight text-[#2f2a24] sm:text-2xl md:text-[1.7rem]">{nombre},</p>

              <p className="mt-4 max-w-prose text-sm leading-7 text-[#5a554f] sm:text-base md:text-[1.05rem]">
                Con inmenso cariño y gratitud, la familia de <strong>Juana Silva Olvera</strong> tiene el honor de
                invitarle a compartir un momento muy especial: la celebración de sus <strong>90 años</strong>, una fecha
                para dar gracias por su vida, su ejemplo y la alegría que ha sembrado en quienes la rodean.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#eee4d4] bg-white/80 p-4 shadow-sm">
                  <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-[#9c7a3d]">Misa de Acción de Gracias</h3>
                  <p className="mt-2 text-sm leading-6 text-[#4d4741]">
                    20 de junio de 2026 — 13:00 hrs<br />
                    Parroquia de Nuestra Señora de Fátima<br />
                    C. Cerro de los Tepozanes 172, Jorge Jiménez Cantú, Tlalnepantla de Baz
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Parroquia+de+Nuestra+Se%C3%B1ora+de+F%C3%A1tima+C.+Cerro+de+los+Tepozanes+172+Jorge+Jim%C3%A9nez+Cant%C3%BA+Tlalnepantla+de+Baz"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex rounded-full bg-[#f3eadf] px-4 py-2 text-sm font-medium text-[#1c3358] transition hover:bg-[#eadfce]"
                  >
                    Ver ubicación
                  </a>
                </div>

                <div className="rounded-2xl border border-[#eee4d4] bg-white/80 p-4 shadow-sm">
                  <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-[#9c7a3d]">Recepción</h3>
                  <p className="mt-2 text-sm leading-6 text-[#4d4741]">
                    20 de junio de 2026 — 15:00 hrs<br />
                    C. Chabacano Mza 2 Lt 12, Colonia Dr. Jorge Jiménez Cantú, Tlalnepantla de Baz
                  </p>
                  <a
                    href="https://maps.app.goo.gl/vK4zCyWuig4m7Aeo8"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex rounded-full bg-[#f3eadf] px-4 py-2 text-sm font-medium text-[#1c3358] transition hover:bg-[#eadfce]"
                  >
                    Ver ubicación
                  </a>
                </div>
              </div>

              <p className="mt-6 max-w-prose text-sm leading-6 text-[#4d4741]">
                Rogamos confirmar asistencia por WhatsApp al <strong>+52 56 1152 8080</strong> antes del{' '}
                <strong>10 de junio de 2026</strong>.
              </p>

              <p className="mt-6 text-sm italic text-[#6a6258]">
                Atentamente,<br />Juana Silva Olvera
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`https://wa.me/5215611528080?text=${waMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#1c3358] px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#132744]"
                >
                  Confirmar por WhatsApp
                </a>
                <span className="text-xs uppercase tracking-[0.22em] text-[#8d7f6d]">Confirmación por mensaje</span>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
