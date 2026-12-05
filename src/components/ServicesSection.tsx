import { services } from '@/data/ecetData';
import SectionHeading from './SectionHeading';

export default function ServicesSection() {
  return (
    <section id="expertise" className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Nos expertises"
          title="Nos Services"
          subtitle="Un accompagnement complet des études à la maîtrise d’œuvre pour les infrastructures, le bâtiment et l’aménagement au Maroc."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                data-reveal
                className="group rounded-xl border border-border bg-cream/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/35 hover:bg-cream"
              >
                <Icon
                  className="h-8 w-8 text-forest transition-colors group-hover:text-gold"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-[17px] leading-snug text-forest">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-body">{s.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
