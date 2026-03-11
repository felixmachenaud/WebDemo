export default function PrendreRendezVousPage() {
  const calendlyUrl = "https://calendly.com/votre-lien"; // placeholder

  return (
    <div className="section-spacing-lg">
      <div className="container-narrow max-w-2xl space-y-8">
        <h1 className="text-3xl font-light tracking-tight text-foreground">
          Prenez rendez-vous avec notre équipe
        </h1>
        <p className="text-lg leading-relaxed text-foreground/90">
          Discutons de votre bien et de vos attentes en matière de conciergerie :
          localisation, type de logement, saisonnalité et niveau de service. Nous
          vous proposerons une offre adaptée et répondrons à toutes vos
          questions.
        </p>
        <a
          href={calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-block text-base"
        >
          Réserver un rendez-vous
        </a>
      </div>
    </div>
  );
}
