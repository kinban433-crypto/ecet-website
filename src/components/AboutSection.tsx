export default function AboutSection() {
  const values = [
    {
      title: 'Rigueur technique',
      text: 'Calculs, vérifications et suivi documenté selon les normes en vigueur.',
    },
    {
      title: 'Conformité',
      text: 'Alignement sur la norme ISO 9001 et les référentiels marocains/internationaux.',
    },
    {
      title: 'Proximité',
      text: 'Équipes qualifiées présentes dans 4 villes pour un suivi de chantier rapproché.',
    },
  ];

  return (
    <section id="qui-sommes-nous" className="bg-surface-subtle py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Visual */}
          <div data-reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl shadow-navy/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about.jpg"
                alt="Équipe d’ingénieurs et techniciens ECET en présentation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/40 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 w-56 rounded-xl border border-border bg-surface p-4 shadow-lg shadow-navy/10 sm:-right-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-steel">
                Certification
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-heading">ISO 9001</p>
              <p className="mt-1 text-xs text-body">
                Management de la qualité au cœur de nos méthodes.
              </p>
            </div>
          </div>

          {/* Narrative */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">
              À propos
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl">
              Qui Sommes-Nous
            </h2>
            <p className="mt-5 text-body">
              ECET (Expert Civil Engineering Technologies) est un Bureau d’Études Techniques
              multidisciplinaire présent au Maroc. Il accompagne collectivités, maîtrises d’œuvre et
              acteurs privés dans la réalisation de projets d’infrastructure, d’aménagement et de
              bâtiment.
            </p>
            <p className="mt-4 text-body">
              La rigueur technique, l’alignement sur la norme ISO 9001 et la présence d’ingénieurs
              et techniciens qualifiés sont au cœur de nos méthodes.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-1">
              {values.map((v) => (
                <li
                  key={v.title}
                  className="flex gap-4 rounded-lg border border-border bg-surface p-4"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-steel/10 text-steel">
                    ✓
                  </span>
                  <div>
                    <p className="font-semibold text-heading">{v.title}</p>
                    <p className="mt-1 text-sm text-body">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
