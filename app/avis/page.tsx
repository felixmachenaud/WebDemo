const testimonials = [
  {
    name: "Marie L.",
    text: "Équipe réactive et professionnelle. Nos voyageurs sont toujours bien accueillis et le bien est impeccable à chaque rotation.",
    rating: 5,
  },
  {
    name: "Pierre D.",
    text: "Conciergerie Pratique gère notre appartement depuis deux ans. Transparence et qualité au rendez-vous.",
    rating: 5,
  },
  {
    name: "Sophie M.",
    text: "Un vrai soulagement de déléguer l'accueil et le ménage. Je recommande sans hésiter.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-amber-400" aria-label={`${count} étoiles`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-lg">★</span>
      ))}
    </div>
  );
}

export default function AvisPage() {
  return (
    <div className="section-spacing-lg">
      <div className="container-narrow">
        <h1 className="mb-2 text-3xl font-light tracking-tight text-foreground">
          Avis clients
        </h1>
        <p className="mb-8 max-w-xl text-foreground/80">
          Retours de propriétaires qui nous font confiance pour la gestion de
          leur bien.
        </p>

        <div className="relative -mx-6 sm:-mx-8">
          <div className="flex gap-6 overflow-x-auto px-6 pb-4 scroll-smooth sm:px-8 [scrollbar-width:thin]">
            {testimonials.map((t, i) => (
              <article
                key={i}
                className="card-base flex min-w-[280px] max-w-[360px] flex-1 flex-col p-6"
              >
                <Stars count={t.rating} />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="mt-4 text-sm font-medium text-foreground">
                  {t.name}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
