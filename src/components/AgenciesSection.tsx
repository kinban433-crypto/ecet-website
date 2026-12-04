import { agencies } from '@/data/ecetData';

export default function AgenciesSection() {
  return (
    <section id="agences" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">
              Présence
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl">
              Nos Agences
            </h2>
            <p className="mt-4 text-body">
              Présence et spécialisation sur les principales villes du Maroc.
            </p>
          </div>
          <p className="text-sm text-body/70 md:max-w-xs">
            Chaque agence mobilise des équipes locales pour un suivi de proximité sur vos projets.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {agencies.map((a) => (
            <article
              key={a.city}
              data-reveal
              className="group relative overflow-hidden rounded-xl border border-border bg-surface-subtle p-7 transition-all duration-300 hover:-translate-y-1 hover:border-steel/40 hover:bg-surface hover:shadow-lg hover:shadow-navy/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-lg font-bold text-white transition-colors group-hover:bg-steel">
                {a.city.charAt(0)}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-heading">
                {a.city}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-body">{a.description}</p>
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-steel/5 transition-transform duration-500 group-hover:scale-150" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
