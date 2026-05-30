import React from "react";

type Props = {
  nombre?: string;
  fotoSrc?: string;
};

export default function Invitacion90({
  nombre = "Estimado/a invitado/a",
  fotoSrc = "/juana-portrait.svg",
}: Props) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#f3efe9] p-8">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left / Center card */}
        <article className="md:col-span-2 bg-white rounded-2xl shadow-lg border border-black/5 overflow-hidden relative">
          {/* Decorative floral top-right (inline SVG) */}
          <div className="absolute top-0 right-0 w-40 opacity-70 pointer-events-none">
            <svg viewBox="0 0 200 120" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
              <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f7ede0"/><stop offset="1" stop-color="#efe6d9"/></linearGradient></defs>
              <g fill="none" stroke="#e6d9c6" stroke-width="1.2">
                <path d="M10 100 C40 20, 100 20, 140 80" stroke="#e2cfa8" />
              </g>
              <g transform="translate(20,8)" fill="#f6f0e9">
                <ellipse cx="80" cy="20" rx="58" ry="18" fill="url(#g)" />
              </g>
            </svg>
          </div>

          <div className="p-10 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Circular photo */}
            <div className="flex-shrink-0">
              <div className="w-44 h-44 md:w-52 md:h-52 rounded-full border-4 border-[#f0e7d9] overflow-hidden bg-[#efe9df] flex items-center justify-center">
                <img src={fotoSrc} alt="Retrato" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Text block */}
            <div className="flex-1 text-[#0b2545]">
              <p className="text-sm text-[#6b5f4a] uppercase tracking-wider">Celebrando la vida</p>
              <h1 className="mt-2 text-2xl md:text-3xl font-serif font-semibold text-[#2b2b2b]">
                Juana Silva Olvera
              </h1>
              <p className="mt-1 text-[#8b6f3a] font-semibold">Sus 90 años</p>

              <blockquote className="mt-4 text-sm text-[#4b4b4b] italic max-w-prose">
                La señora <strong>Juana Silva Olvera</strong> tiene el honor de invitarle a la celebración de su 90.º
                aniversario de vida.
              </blockquote>

              {/* Ceremony + Reception */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-black/5 bg-[#faf8f6]">
                  <h3 className="text-xs font-medium text-[#8b6f3a]">Misa de Acción de Gracias</h3>
                  <p className="mt-1 text-sm text-[#3b3b3b]">
                    20 de junio de 2026 — 13:00 hrs<br />
                    Parroquia de Nuestra Señora de Fátima<br />
                    C. Cerro de los Tepozanes 172, Jorge Jiménez Cantú
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-black/5 bg-[#faf8f6]">
                  <h3 className="text-xs font-medium text-[#8b6f3a]">Recepción</h3>
                  <p className="mt-1 text-sm text-[#3b3b3b]">
                    20 de junio de 2026 — 15:00 hrs<br />
                    C. Chabacano Mza 2 Lt 12, Colonia Dr. Jorge Jiménez Cantú
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm text-[#3b3b3b]">
                Rogamos confirmar asistencia por WhatsApp al <strong>+52 56 1152 8080</strong> antes del <strong>10 de junio de 2026</strong>.
              </p>

              <p className="mt-6 italic text-sm text-[#555]">Atentamente,<br />Juana Silva Olvera</p>
            </div>
          </div>
        </article>

        {/* Right panel: RSVP + map/button (mobile: below, on desktop: right column) */}
        <aside className="bg-white rounded-2xl shadow-md border border-black/5 p-6 flex flex-col gap-4">
          <div className="text-center">
            <h4 className="text-sm font-semibold text-[#2b2b2b]">Confirmar asistencia</h4>
            <p className="text-xs text-[#666] mt-1">Envíe un mensaje por WhatsApp</p>
          </div>

          <div className="mt-2">
            <a
              href={`https://wa.me/5215611528080?text=${encodeURIComponent("Hola, soy [tu nombre]. Confirmo asistencia a la celebración del 90.º aniversario de Juana Silva Olvera el 20/06/2026. Gracias.")}`}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0b2545] hover:bg-[#091b3a] text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="inline-block" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.5 3.5L3.5 20.5" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              Confirmar por WhatsApp
            </a>
          </div>

          <div className="pt-2 border-t border-black/5">
            <h5 className="text-xs font-medium text-[#8b6f3a]">Ubicación</h5>
            <p className="text-sm text-[#3b3b3b] mt-1">Parroquia de Nuestra Señora de Fátima</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=C.+Cerro+de+los+Tepozanes+172+Tlalnepantla"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm bg-[#f7efe6] text-[#0b2545] px-3 py-2 rounded-md"
            >
              Ver ubicación en Maps
            </a>
          </div>

          <div className="pt-2 border-t border-black/5">
            <h5 className="text-xs font-medium text-[#8b6f3a]">Detalles</h5>
            <p className="text-xs text-[#666] mt-1">Casa — C. Chabacano Mza 2 Lt 12</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
