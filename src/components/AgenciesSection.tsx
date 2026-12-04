import { agencies } from '@/data/ecetData';

export default function AgenciesSection() {
  return (
    <section id="agences" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold text-heading">Nos Agences</h2>
        <p className="mt-3 max-w-2xl text-body">
          Présence et spécialisation sur les principales villes du Maroc.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {agencies.map((a) => (
            <div
              key={a.city}
              data-reveal
              className="rounded-lg border border-border bg-surface-subtle p-8 transition-transform hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-heading">{a.city}</h3>
              <p className="mt-3 text-body">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
