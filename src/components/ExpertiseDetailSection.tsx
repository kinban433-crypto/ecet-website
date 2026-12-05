import { Check } from 'lucide-react';
import { expertiseCards } from '@/data/ecetData';
import SectionHeading from './SectionHeading';
import ExplodedStructure from './ExplodedStructure';

const levels = [
  { label: 'Toiture', color: '#2f6b52' },
  { label: 'Plancher haut', color: '#3c7a61' },
  { label: 'Plancher bas', color: '#2f6b52' },
  { label: 'Fondations', color: '#b5894c' },
];

export default function ExpertiseDetailSection() {
  return (
    <section id="expertise-detail" className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          eyebrow="Savoir-faire"
          title="Nos études techniques"
          subtitle="Des livrables complets, du dimensionnement aux pièces écrites, pour sécuriser chaque phase de votre projet."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {expertiseCards.map((card) => {
            const Icon = card.icon;
            const onPhoto = Boolean(card.image);
            return (
              <article
                key={card.title}
                data-reveal
                className={`relative overflow-hidden rounded-2xl border ${
                  onPhoto ? 'border-forest-deep/30' : 'border-border bg-surface'
                }`}
              >
                {card.image ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-forest-deep/85" />
                  </>
                ) : null}

                <div className="relative p-7">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-lg border ${
                      onPhoto
                        ? 'border-cream/25 bg-cream/10 text-cream'
                        : 'border-border bg-cream text-forest'
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <h3 className={`mt-5 text-[26px] ${onPhoto ? 'text-cream' : 'text-forest'}`}>
                    {card.title}
                  </h3>

                  <ul className="mt-4 space-y-3">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className={`flex gap-3 text-[13px] leading-relaxed ${
                          onPhoto ? 'text-cream/85' : 'text-body'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            onPhoto ? 'text-gold' : 'text-forest'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-border bg-cream-deep/40 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="p-7 md:p-9">
            <p className="text-sm font-medium text-forest">Vue éclatée</p>
            <h3 className="mt-2 text-[26px] leading-tight text-heading">
              Quatre niveaux d’étude, une même exigence
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-body">
              De la fondation à la toiture, chaque niveau est calculé, vérifié et documenté dans
              notre démarche structure. Faites défiler pour séparer les couches du bâtiment.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-3 text-xs text-body">
              {levels.map((level) => (
                <li key={level.label} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: level.color }}
                    aria-hidden="true"
                  />
                  {level.label}
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-body">
              Béton armé, charpente métallique, plans APS / APD / DCE et modélisation 3D.
            </p>
          </div>

          <div className="relative min-h-[320px] border-t border-border bg-cream-deep/30 p-4 lg:border-l lg:border-t-0">
            <ExplodedStructure />
          </div>
        </div>
      </div>
    </section>
  );
}
