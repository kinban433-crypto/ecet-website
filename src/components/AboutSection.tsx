
export default function AboutSection() {
  return (
    <section id="carriere" className="bg-surface-subtle py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Leadership / team visual */}
          <div data-reveal className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about.jpg"
              alt="Équipe d’ingénieurs et techniciens ECET en présentation"
              loading="lazy"
              className="h-full w-full rounded-lg object-cover"
            />
          </div>

          {/* Company narrative */}
          <div>
            <h2 className="text-3xl font-bold text-heading">Qui Sommes-Nous</h2>
            <p className="mt-4 text-body">
              ECET (Expert Civil Engineering Technologies) est un Bureau d’Études Techniques
              multidisciplinaire présent au Maroc. Il accompagne collectivités, maîtrises
              d’œuvre et acteurs privés dans la réalisation de projets d’infrastructure,
              d’aménagement et de bâtiment.
            </p>
            <p className="mt-4 text-body">
              La rigueur technique, l’alignement sur la norme ISO 9001 et la présence d’ingénieurs
              et techniciens qualifiés sont au cœur de nos méthodes.
            </p>
            <ul className="mt-6 space-y-3 text-body">
              <li className="flex items-start gap-3">
                <span className="mt-1 text-steel">✓</span>
                <span>Études, conception et suivi technique pour le génie civil.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-steel">✓</span>
                <span>Conformité aux normes marocaines et internationales de génie civil.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-steel">✓</span>
                <span>Ingénieurs et techniciens qualifiés, maîtrise d’œuvre et contrôle qualité.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
