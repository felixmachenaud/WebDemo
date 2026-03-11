import Link from "next/link";
import Image from "next/image";
import {
  Key,
  Sparkles,
  Wrench,
  Users,
} from "lucide-react";

export default function AccueilPage() {
  return (
    <div className="section-spacing-lg">
      {/* Hero : nuage dégradé + phrase + image en cercle */}
      <section className="container-narrow mb-section-lg flex flex-col items-center">
        <div className="hero-cloud w-full max-w-4xl rounded-[3rem] px-8 py-12 text-center sm:px-12 sm:py-16 md:rounded-[4rem] md:px-16 md:py-20">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Avec <span className="hero-highlight">Conciergerie Pratique</span> vous êtes loin d&apos;oublier vos vacances
          </h1>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-8">
          {[
            { src: "/hero.jpg", alt: "Conciergerie - bien en location" },
            { src: "/hero1.jpeg", alt: "Séjour et vacances" },
            { src: "/hero2.jpeg", alt: "Location saisonnière" },
          ].map((img) => (
            <div
              key={img.src}
              className="relative size-36 overflow-hidden rounded-full shadow-[0_0_30px_-5px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.06)] sm:size-44 md:size-52"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 208px"
                priority
              />
            </div>
          ))}
        </div>
      </section>

      {/* Short presentation */}
      <section className="container-narrow mb-section-lg">
        <p className="max-w-2xl text-lg leading-relaxed text-foreground/90">
          Conciergerie Pratique assure la gestion de votre bien en location
          saisonnière : accueil des voyageurs, ménage, maintenance et suivi au
          quotidien pour que vous profitiez sereinement de vos revenus.
        </p>
      </section>

      {/* Services list */}
      <section className="container-narrow mb-section-lg">
        <h2 className="mb-6 text-xl font-medium text-foreground">
          Nos services
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Accueil et remise des clés",
              icon: Key,
            },
            {
              label: "Ménage et préparation des séjours",
              icon: Sparkles,
            },
            {
              label: "Maintenance et dépannage",
              icon: Wrench,
            },
            {
              label: "Suivi et relation locataires",
              icon: Users,
            },
          ].map(({ label, icon: Icon }, i) => (
            <li
              key={i}
              className="rounded-card border border-border bg-white p-5 shadow-soft"
            >
              <Icon
                className="mb-3 size-8 text-foreground/70"
                aria-hidden
              />
              <span className="text-foreground">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="container-narrow">
        <Link href="/prendre-rendez-vous" className="btn-primary">
          Prendre rendez-vous
        </Link>
      </section>
    </div>
  );
}
