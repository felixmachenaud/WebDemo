import Image from "next/image";

export default function AProposPage() {
  const team = [
    {
      name: "Prénom Nom",
      role: "Fondateur / Gérant",
      photo: "/equipe/fondateur.jpeg",
      description:
        "Courte description du parcours et des responsabilités au sein de la conciergerie.",
    },
    {
      name: "Prénom Nom",
      role: "Chargé(e) d'accueil",
      photo: "/equipe/charge-accueil.jpeg",
      description:
        "Présentation du rôle et de l'expérience dans l'accueil des voyageurs.",
    },
  ];

  return (
    <div className="section-spacing-lg">
      <div className="container-narrow space-y-section-lg">
        {/* Introduction */}
        <section>
          <h1 className="mb-6 text-3xl font-light tracking-tight text-foreground">
            À propos
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-foreground/90">
            Conciergerie Pratique accompagne les propriétaires dans la gestion
            de leur bien en location courte durée. Notre mission : offrir un
            service de conciergerie fiable et personnalisé, pour des séjours
            réussis et des propriétaires sereins.
          </p>
        </section>

        {/* Notre histoire */}
        <section>
          <h2 className="mb-4 text-xl font-medium text-foreground">
            Notre histoire
          </h2>
          <p className="max-w-2xl leading-relaxed text-foreground/90">
            La conciergerie est née de l&apos;envie de professionnaliser la gestion
            des locations saisonnières dans notre région. Nous avons construit
            une équipe et des process pour garantir qualité d&apos;accueil et
            réactivité, tout en restant proches des propriétaires et des
            voyageurs.
          </p>
        </section>

        {/* Qui sommes-nous */}
        <section>
          <h2 className="mb-4 text-xl font-medium text-foreground">
            Qui sommes-nous
          </h2>
          <p className="max-w-2xl leading-relaxed text-foreground/90">
            Nous privilégions la transparence, la réactivité et le relationnel.
            Chaque bien est traité avec le même soin, et nous nous engageons à
            communiquer clairement avec les propriétaires comme avec les
            locataires.
          </p>
        </section>

        {/* Notre équipe */}
        <section>
          <h2 className="mb-6 text-xl font-medium text-foreground">
            Notre équipe
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {team.map((member, i) => (
              <article
                key={i}
                className="card-base flex flex-col overflow-hidden p-0"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-medium text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
