import Image from "next/image";

const assets = [
  {
    id: 1,
    title: "Appartement centre-ville",
    description:
      "T2 lumineux, idéal pour courts séjours. Entièrement équipé et géré par notre conciergerie.",
    location: "Lyon",
    image: "/assets/appartement-centre-ville.jpeg",
  },
  {
    id: 2,
    title: "Maison avec jardin",
    description:
      "Maison familiale proche des commodités. Accueil et ménage assurés à chaque rotation.",
    location: "Annecy",
    image: "/assets/maison-jardin.jpeg",
  },
  {
    id: 3,
    title: "Studio proche gare",
    description:
      "Studio fonctionnel pour voyageurs en déplacement professionnel ou court séjour.",
    location: "Lyon",
    image: "/assets/studio-gare.jpeg",
  },
];

export default function AssetPage() {
  return (
    <div className="section-spacing-lg">
      <div className="container-narrow">
        <h1 className="mb-2 text-3xl font-light tracking-tight text-foreground">
          Biens gérés
        </h1>
        <p className="mb-10 max-w-xl text-foreground/80">
          Quelques exemples de biens dont nous assurons la conciergerie.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((item) => (
            <article
              key={item.id}
              className="card-base overflow-hidden transition hover:shadow-card"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-col p-6">
                <h2 className="text-lg font-medium text-foreground">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-muted">{item.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
