export default function ContactPage() {
  return (
    <div className="section-spacing-lg">
      <div className="container-narrow grid gap-section-lg lg:grid-cols-2 lg:gap-12">
        <div>
          <h1 className="mb-4 text-3xl font-light tracking-tight text-foreground">
            Contactez-nous
          </h1>
          <p className="mb-8 max-w-md text-lg leading-relaxed text-foreground/90">
            Une question sur la gestion de votre bien ou sur nos services ?
            N&apos;hésitez pas à nous écrire ou à nous appeler.
          </p>

          <div className="space-y-4 text-foreground/90">
            <div>
              <span className="block text-sm font-medium text-muted">Email</span>
              <a
                href="mailto:contact@conciergerie-pratique.fr"
                className="hover:text-foreground"
              >
                contact@conciergerie-pratique.fr
              </a>
            </div>
            <div>
              <span className="block text-sm font-medium text-muted">
                Téléphone
              </span>
              <a href="tel:+33000000000" className="hover:text-foreground">
                +33 0 00 00 00 00
              </a>
            </div>
            <div>
              <span className="block text-sm font-medium text-muted">
                Adresse
              </span>
              <span>Adresse placeholder (à compléter)</span>
            </div>
          </div>
        </div>

        <div className="card-base p-6 sm:p-8">
          <h2 className="mb-4 text-lg font-medium text-foreground">
            Envoyez-nous un message
          </h2>
          <form className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-sm font-medium text-foreground"
              >
                Nom
              </label>
              <input
                id="contact-name"
                type="text"
                className="w-full rounded-button border border-border bg-white px-4 py-2.5 text-foreground outline-none transition focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-sm font-medium text-foreground"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className="w-full rounded-button border border-border bg-white px-4 py-2.5 text-foreground outline-none transition focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10"
                placeholder="vous@exemple.com"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="mb-1 block text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className="w-full rounded-button border border-border bg-white px-4 py-2.5 text-foreground outline-none transition focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10"
                placeholder="Votre message..."
              />
            </div>
            <button type="submit" className="btn-primary">
              Envoyer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
