export default function Home() {
  const whatsappHref =
    'https://wa.me/5493834406823?text=Hola%20Villagra%E2%80%99s%2C%20quiero%20hacer%20una%20consulta.';
  const instagramHref = 'https://www.instagram.com/villagras.catamarca';
  const mapsHref = 'https://maps.google.com/?q=Av.+Illia+509+Catamarca+Capital+Argentina';

  const services = [
    { name: 'Corte de hombre', price: '$18.000', desc: 'Corte prolijo, actual o clásico, con terminación cuidada.' },
    { name: 'Corte de niño', price: '$15.000', desc: 'Atención tranquila, prolija y con paciencia para los más chicos.' },
    { name: 'Corte de dama', price: '$25.000', desc: 'Servicio pensado para renovar la imagen con detalle y presencia.' },
    { name: 'Perfilado de barba', price: '$6.000', desc: 'Definición, simetría y terminación limpia.' },
  ];

  const features = [
    'Peluquería familiar con historia desde 1965',
    'Local en Av. Illia 509 desde 1990',
    'Atención por orden de llegada',
    'Cortes, barba y servicios de peluquería',
  ];

  const gallery = [
    'Cortes masculinos',
    'Perfilado de barba',
    'Corte clásico a tijera',
    'Alisados y servicios de peluquería',
  ];

  return (
    <div className="min-h-screen bg-[#ebe2d3] text-[#1f2b24] selection:bg-[#0f5132]/20">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(221,187,194,0.35),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(14,84,58,0.16),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between rounded-full border border-black/10 bg-white/50 px-5 py-3 backdrop-blur-xl shadow-sm">
            <div>
              <div className="text-xs uppercase tracking-[0.28em] text-[#0f5132]">Villagra’s</div>
              <div className="text-sm font-medium">Peluquería y barbería</div>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0f5132] px-4 py-2 text-sm font-medium text-white transition hover:scale-[1.02]"
            >
              Consultar por WhatsApp
            </a>
          </header>

          <div className="grid gap-10 pb-14 pt-16 lg:grid-cols-[1.25fr_0.9fr] lg:items-center lg:pb-20 lg:pt-24">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-[#0f5132]/15 bg-white/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#0f5132] backdrop-blur">
                Peluquería y barbería en Catamarca
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
                Tu mejor versión empieza acá.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-black/70 sm:text-lg">
                En Villagra’s combinamos tradición familiar, atención profesional y una imagen renovada
                para que cada corte, barba o servicio de peluquería tenga una terminación prolija y cuidada.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#servicios"
                  className="rounded-full bg-[#0f5132] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-[#0f5132]/20 transition hover:-translate-y-0.5"
                >
                  Ver servicios
                </a>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-black/10 bg-white/70 px-6 py-3 text-sm font-medium backdrop-blur transition hover:bg-white"
                >
                  Cómo llegar
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <StatCard title="Ubicación" value="Av. Illia 509" subtitle="Catamarca Capital" />
                <StatCard title="Atención" value="Por llegada" subtitle="Sin turno previo" />
                <StatCard title="Pagos" value="Efectivo" subtitle="transferencia y débito" />
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-10 hidden h-28 w-28 rounded-full bg-[#ddb7c2]/70 blur-3xl lg:block" />
              <div className="absolute -bottom-6 right-0 hidden h-32 w-32 rounded-full bg-[#0f5132]/20 blur-3xl lg:block" />
              <div className="relative rounded-[2rem] border border-black/10 bg-white/70 p-4 shadow-2xl backdrop-blur-xl">
                <div className="rounded-[1.6rem] bg-gradient-to-br from-[#0f5132] via-[#164b37] to-[#1f2b24] p-8 text-white shadow-inner">
                  <div className="text-xs uppercase tracking-[0.3em] text-[#e9d9de]">Tradición y nueva imagen</div>
                  <div className="mt-5 text-3xl font-semibold leading-tight">
                    Villagra’s
                    <br />
                    peluquería y barbería
                  </div>
                  <div className="mt-6 h-px w-full bg-white/15" />
                  <div className="mt-6 grid gap-3 text-sm text-white/85">
                    {features.map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl bg-white/8 px-4 py-3">
                        <div className="mt-1 h-2 w-2 rounded-full bg-[#ddb7c2]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-6 sm:px-10 lg:px-12">
        <div className="grid gap-4 md:grid-cols-4">
          {gallery.map((item, index) => (
            <div
              key={item}
              className="group rounded-[1.75rem] border border-black/10 bg-white/65 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-8 aspect-[4/3] rounded-[1.25rem] bg-gradient-to-br from-[#0f5132] to-[#ddb7c2] opacity-95" />
              <div className="text-xs uppercase tracking-[0.25em] text-black/45">0{index + 1}</div>
              <div className="mt-2 text-lg font-medium">{item}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-[#0f5132]">Servicios</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Servicios claros, atención prolija y estilo cuidado.</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-black/65 sm:text-base">
            Precios visibles para los servicios principales. Para trabajos como alisado, color o cambios más específicos,
            consultanos por WhatsApp para evaluar largo, cantidad y estado del cabello.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.name}
              className="rounded-[1.8rem] border border-black/10 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="text-sm uppercase tracking-[0.22em] text-[#0f5132]">Servicio</div>
              <div className="mt-3 text-2xl font-semibold leading-tight">{service.name}</div>
              <div className="mt-5 text-3xl font-semibold text-[#0f5132]">{service.price}</div>
              <p className="mt-4 text-sm leading-6 text-black/65">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 sm:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-black/10 bg-white/70 p-8 shadow-sm backdrop-blur">
            <div className="text-xs uppercase tracking-[0.28em] text-[#0f5132]">Horarios</div>
            <h3 className="mt-3 text-2xl font-semibold">Atención por orden de llegada.</h3>
            <div className="mt-6 space-y-3 text-sm sm:text-base">
              <Row label="Lunes" value="17:00 a 22:00" />
              <Row label="Martes a sábado" value="09:00 a 13:00 · 17:00 a 22:00" />
              <Row label="Domingo" value="Cerrado" />
            </div>
          </div>

          <div className="rounded-[2rem] border border-black/10 bg-[#0f5132] p-8 text-white shadow-sm">
            <div className="text-xs uppercase tracking-[0.28em] text-[#ddb7c2]">Pagos</div>
            <h3 className="mt-3 text-2xl font-semibold">Medios de pago simples.</h3>
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
              Podés abonar en efectivo, transferencia o débito. También podés consultar por WhatsApp antes de venir
              si necesitás confirmar un servicio o precio específico.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Efectivo', 'Transferencia', 'Débito'].map((item) => (
                <span key={item} className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="ubicacion" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-black/10 bg-white/70 p-8 shadow-sm backdrop-blur">
            <div className="text-xs uppercase tracking-[0.28em] text-[#0f5132]">Ubicación</div>
            <h3 className="mt-3 text-3xl font-semibold">Estamos en Av. Illia 509.</h3>
            <p className="mt-5 text-base leading-7 text-black/70">
              Villagra’s Peluquería y Barbería atiende en Av. Illia 509, Catamarca Capital, Argentina.
            </p>
            <p className="mt-3 text-sm leading-6 text-black/60">
              Vení directamente dentro de los horarios de atención o consultanos por WhatsApp si querés preguntar por un servicio específico.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#0f5132] px-6 py-3 text-sm font-medium text-white"
              >
                Consultar por WhatsApp
              </a>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium"
              >
                Abrir mapa
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-black/10 bg-gradient-to-br from-[#f6f0e7] to-white p-5 shadow-sm">
            <div className="flex h-full min-h-[340px] items-end rounded-[1.5rem] border border-black/5 bg-[linear-gradient(135deg,rgba(15,81,50,0.06),rgba(221,183,194,0.20))] p-6">
              <div className="max-w-md rounded-[1.4rem] bg-white/85 p-5 backdrop-blur">
                <div className="text-xs uppercase tracking-[0.25em] text-[#0f5132]">Historia familiar</div>
                <div className="mt-2 text-2xl font-semibold">Una peluquería con trayectoria.</div>
                <p className="mt-3 text-sm leading-6 text-black/65">
                  Villagra’s forma parte de una historia familiar de peluquería que viene desde 1965,
                  con presencia en esta ubicación desde 1990 y una nueva etapa de imagen, servicio y crecimiento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="px-6 pb-24 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-[2.2rem] bg-[#1c2b24] px-8 py-12 text-white shadow-2xl sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#ddb7c2]">Contacto</div>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Villagra’s Peluquería y Barbería
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                Estamos en Av. Illia 509, Catamarca Capital. Atendemos por orden de llegada y también podés escribirnos
                por WhatsApp para consultar por servicios, precios o disponibilidad.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#1c2b24] transition hover:-translate-y-0.5"
              >
                WhatsApp
              </a>
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/15"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value, subtitle }: { title: string; value: string; subtitle: string }) {
  return (
    <div className="rounded-[1.5rem] border border-black/10 bg-white/70 p-5 shadow-sm backdrop-blur">
      <div className="text-xs uppercase tracking-[0.25em] text-[#0f5132]">{title}</div>
      <div className="mt-3 text-xl font-semibold">{value}</div>
      <div className="mt-1 text-sm text-black/55">{subtitle}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-[#f8f4ee] px-4 py-4">
      <span className="font-medium">{label}</span>
      <span className="text-right text-black/65">{value}</span>
    </div>
  );
}
