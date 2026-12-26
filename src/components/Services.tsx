import { Check } from 'lucide-react';
import { services, type Service } from '@/data/services';

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article
      className="reveal group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.06] md:p-8"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <h3 className="max-w-md font-display text-2xl font-bold leading-tight text-white md:text-[1.7rem]">
        {service.name}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">{service.description}</p>

      <div className="mt-8 border-t border-white/10 pt-6">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {service.pricePrefix && <span className="text-sm text-slate-400">{service.pricePrefix}</span>}
          <span className="font-display text-5xl font-extrabold text-brand-400">{service.price} zł</span>
        </div>
        {service.priceNote && <p className="mt-2 text-xs text-slate-400">{service.priceNote}</p>}
      </div>

      <a href="tel:+48579254800" className="btn-primary mt-7">Zadzwoń i umów termin</a>

      <div className="mt-5 flex items-center gap-2 text-sm text-slate-300">
        <Check className="h-4 w-4 shrink-0 text-accent-400" />
        Indywidualna wycena i terminy przez telefon lub Instagram
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">USŁUGI</p>
          <h2 className="section-title mt-3">Detailing wnętrza dopasowany do Twojego auta</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
