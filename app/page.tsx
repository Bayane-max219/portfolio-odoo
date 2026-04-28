"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const stack = [
  { label: "Python", level: 92 },
  { label: "Odoo Framework (ORM)", level: 90 },
  { label: "PostgreSQL", level: 85 },
  { label: "XML / QWeb", level: 88 },
  { label: "REST / XML-RPC API", level: 82 },
  { label: "Odoo.sh / Docker", level: 80 },
  { label: "Git / GitHub Actions", level: 78 },
  { label: "JavaScript (OWL)", level: 70 },
];

const parcours = [
  {
    titre: "Développement Odoo 17 — Modules custom",
    structure: "Projet personnel · Open Source",
    period: "2025 — 2026",
    bullets: [
      "4 modules Odoo 17 complets publiés sur GitHub : subscription manager, e-commerce sync, approval workflow, advanced HR.",
      "Implémentation de patterns ORM avancés : @api.depends, @api.constrains, @api.model_create_multi, AbstractModel.",
      "Intégrations REST API (WooCommerce, Shopify) avec webhooks HMAC-SHA256 et queue asynchrone.",
    ],
  },
  {
    titre: "Formation autodidacte Odoo & Python",
    structure: "Autoformation · Documentation officielle Odoo",
    period: "2024 — 2025",
    bullets: [
      "Maîtrise du framework Odoo : ORM, vues XML, QWeb, sécurité (ir.model.access, record rules).",
      "Étude approfondie du code source Odoo 17 — modules account, purchase, hr, mail.",
      "Déploiement local via Docker Compose + PostgreSQL pour tests et développement.",
    ],
  },
];

const tools = [
  "Odoo 15/16/17",
  "PyCharm",
  "pgAdmin",
  "Docker",
  "Odoo.sh",
  "Git",
  "Postman",
  "Ansible",
];

function SkillBar({ label, level }: { label: string; level: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(level);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-sans font-medium text-charcoal tracking-wide">
          {label}
        </span>
        <span className="text-sm font-sans text-plum font-semibold">
          {level}%
        </span>
      </div>
      <div className="h-px bg-plum/20 w-full">
        <div
          className="h-px bg-plum transition-all duration-700 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream text-charcoal">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-cream/90 backdrop-blur-sm border-b border-plum/10">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
          <span className="font-serif text-plum text-lg tracking-wider">
            B·M·S
          </span>
          <div className="hidden md:flex items-center gap-10">
            {["Stack", "Parcours", "Projets", "Contact"].map((s) => (
              <a key={s} href={s === "Parcours" ? "#missions" : `#${s.toLowerCase()}`} className="nav-link">
                {s}
              </a>
            ))}
          </div>
          <button
            className="md:hidden text-plum"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span className="block w-5 h-px bg-plum mb-1" />
            <span className="block w-5 h-px bg-plum mb-1" />
            <span className="block w-5 h-px bg-plum" />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-cream border-t border-plum/10 px-6 py-4 flex flex-col gap-4">
            {["Stack", "Parcours", "Projets", "Contact"].map((s) => (
              <a
                key={s}
                href={s === "Parcours" ? "#missions" : `#${s.toLowerCase()}`}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {s}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center gap-12 md:gap-16">
          {/* TEXT */}
          <div className="flex-1">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-plum mb-6">
              Freelance · Remote · Disponible
            </p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-charcoal leading-tight mb-6">
              Bayane Miguel
              <br />
              <span className="text-plum italic">Singcol</span>
            </h1>
            <h2 className="font-serif text-xl md:text-2xl text-plum/80 mb-8 font-normal italic">
              Développeur Odoo — Spécialiste Python
            </h2>
            <p className="font-body text-base md:text-lg text-charcoal/70 max-w-xl leading-relaxed mb-10">
              Je développe et déploie vos modules Odoo sur-mesure. Python, ORM,
              QWeb, intégrations API — livraison propre, documentée, prête pour la
              production.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-block px-8 py-3 bg-plum text-cream font-sans text-sm tracking-widest uppercase hover:bg-plum-dark transition-colors duration-200"
              >
                Me contacter
              </a>
              <a
                href="#missions"
                className="inline-block px-8 py-3 border border-plum text-plum font-sans text-sm tracking-widest uppercase hover:bg-plum/5 transition-colors duration-200"
              >
                Voir les missions
              </a>
            </div>
          </div>

          {/* PORTRAIT */}
          <div className="flex-shrink-0 flex justify-center md:justify-end">
            <div className="relative">
              {/* Cadre décoratif décalé */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-plum/30" />
              <div className="relative w-56 md:w-64 overflow-hidden"
                   style={{ aspectRatio: "3/4" }}>
                <Image
                  src="/profile.png"
                  alt="Bayane Miguel Singcol"
                  fill
                  className="object-cover object-top grayscale-[15%]"
                  priority
                />
              </div>
              {/* Badge statut */}
              <div className="absolute -bottom-5 left-4 bg-cream border border-plum/20 px-4 py-2 shadow-sm">
                <span className="font-sans text-xs tracking-widest uppercase text-plum">
                  ● Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="section-divider" />

      {/* STACK */}
      <section id="stack" className="py-20 px-6 max-w-5xl mx-auto">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-plum mb-2">
          Compétences
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-12">
          Stack technique
        </h2>
        <div className="grid md:grid-cols-2 gap-x-16">
          {stack.map((s) => (
            <SkillBar key={s.label} label={s.label} level={s.level} />
          ))}
        </div>
        <div className="mt-12">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-plum mb-4">
            Outils & environnement
          </p>
          <div className="flex flex-wrap gap-3">
            {tools.map((t) => (
              <span
                key={t}
                className="px-4 py-1.5 border border-plum/30 text-sm font-sans text-plum"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* PARCOURS */}
      <section id="missions" className="py-20 px-6 max-w-5xl mx-auto">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-plum mb-2">
          Parcours
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-12">
          Expérience & Formation
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {parcours.map((m) => (
            <div key={m.titre} className="project-card">
              <p className="font-sans text-xs tracking-widest uppercase text-plum/60 mb-1">
                {m.period}
              </p>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-1">
                {m.titre}
              </h3>
              <p className="font-sans text-xs text-plum mb-4">{m.structure}</p>
              <ul className="space-y-2">
                {m.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm font-body text-charcoal/70 leading-relaxed">
                    <span className="text-plum mt-1 shrink-0">—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* PROJETS OPEN SOURCE */}
      <section id="projets" className="py-20 px-6 max-w-5xl mx-auto">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-plum mb-2">
          Open Source
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
          Modules Odoo — GitHub
        </h2>
        <p className="font-body text-charcoal/60 mb-10 max-w-2xl">
          4 modules Odoo 17 complets — Python, ORM, QWeb, API, webhooks. Code vérifiable sur GitHub.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              name: "odoo-subscription-manager",
              desc: "Gestion abonnements récurrents — facturation automatique, portail client QWeb, crons quotidiens, mail.thread.",
              tags: ["Python", "ORM", "QWeb PDF", "ir.cron", "CustomerPortal"],
              href: "https://github.com/Bayane-max219/odoo-subscription-manager",
            },
            {
              name: "odoo-ecommerce-sync",
              desc: "Connecteur bidirectionnel WooCommerce/Shopify — webhooks HMAC-SHA256, queue async avec backoff exponentiel.",
              tags: ["Python", "REST API", "Webhooks", "AbstractModel", "PostgreSQL"],
              href: "https://github.com/Bayane-max219/odoo-ecommerce-sync",
            },
            {
              name: "odoo-approval-workflow",
              desc: "Moteur d'approbation multi-niveaux — override button_confirm(), machine d'états 5 étapes, escalade automatique.",
              tags: ["Python", "ORM", "button_confirm", "ir.cron", "Activities"],
              href: "https://github.com/Bayane-max219/odoo-approval-workflow",
            },
            {
              name: "odoo-advanced-hr",
              desc: "Matrice compétences, cycles d'évaluation performance, plans de formation — KPIs calculés en temps réel.",
              tags: ["Python", "ORM", "@api.depends", "TransientModel", "mail.thread"],
              href: "https://github.com/Bayane-max219/odoo-advanced-hr",
            },
          ].map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card group hover:border-plum/40 transition-colors duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-plum transition-colors duration-200">
                  {p.name}
                </h3>
                <span className="font-sans text-xs text-plum/50 mt-1">→</span>
              </div>
              <p className="font-body text-sm text-charcoal/60 leading-relaxed mb-4">
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-plum/5 border border-plum/20 text-xs font-sans text-plum">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 max-w-5xl mx-auto text-center">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-plum mb-2">
          Contact
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
          Travaillons ensemble
        </h2>
        <p className="font-body text-charcoal/60 mb-10 max-w-md mx-auto">
          Disponible pour missions freelance remote. Réponse sous 24h.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
          <a
            href="mailto:baymi312@gmail.com"
            className="font-sans text-sm tracking-widest uppercase text-plum hover:underline"
          >
            baymi312@gmail.com
          </a>
          <span className="hidden sm:block text-plum/30">|</span>
          <a
            href="tel:+261348349886"
            className="font-sans text-sm tracking-widest uppercase text-plum hover:underline"
          >
            +261 34 83 498 86
          </a>
          <span className="hidden sm:block text-plum/30">|</span>
          <a
            href="https://github.com/Bayane-max219"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm tracking-widest uppercase text-plum hover:underline"
          >
            GitHub
          </a>
        </div>
        <a
          href="mailto:baymi312@gmail.com"
          className="inline-block px-10 py-3 bg-plum text-cream font-sans text-sm tracking-widest uppercase hover:bg-plum-dark transition-colors duration-200"
        >
          Envoyer un message
        </a>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-plum/10 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-serif text-plum text-sm italic">
            Bayane Miguel Singcol
          </span>
          <span className="font-sans text-xs text-charcoal/30 tracking-wider">
            Développeur Odoo · Freelance · 2026
          </span>
        </div>
      </footer>
    </div>
  );
}
