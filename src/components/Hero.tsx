import { Phone, Instagram } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <img src="/gallery/IMG_3288_4.jpeg" alt="Wyczyszczone wnętrze z jasną skórzaną tapicerką" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/20" />
      <div className="container-x relative pb-14 pt-32 md:pb-24">
        <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl" style={{ fontStretch: '118%' }}>
          {t('hero.title')} {t('hero.titleAccent')}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">{t('hero.subtitle')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="tel:+48579254800" className="btn-primary">
            <Phone className="h-4 w-4" /> +48 579 254 800
          </a>
          <a href="https://www.instagram.com/da.detailing.zg/" target="_blank" rel="noreferrer" className="btn-ghost bg-ink-950/50">
            <Instagram className="h-4 w-4" /> da.detailing.zg
          </a>
          <a href="#services" className="btn-ghost bg-ink-950/50">{t('hero.viewPricing')}</a>
        </div>
      </div>
    </section>
  );
}
