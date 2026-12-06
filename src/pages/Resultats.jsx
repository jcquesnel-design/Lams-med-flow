import { Link } from 'react-router-dom';
import { Lock, Clock, FileCheck2, UserCheck, Phone, ShieldCheck } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import { contact } from '@/data/site';

const steps = [
  {
    icon: UserCheck,
    title: 'Le prélèvement',
    text: 'Lors de votre venue, votre dossier est ouvert et un identifiant de dossier vous est remis avec votre bon de prélèvement.',
  },
  {
    icon: FileCheck2,
    title: 'L’analyse',
    text: 'Les échantillons sont analysés sur place, puis les résultats sont contrôlés et validés par un biologiste.',
  },
  {
    icon: Clock,
    title: 'La mise à disposition',
    text: 'Le délai dépend de l’analyse : de quelques heures à plusieurs jours pour les examens confiés à nos partenaires.',
  },
  {
    icon: Lock,
    title: 'La consultation',
    text: 'Vos résultats vous sont remis de façon sécurisée, au laboratoire ou par votre prescripteur, sur présentation de vos identifiants.',
  },
];

const delays = [
  ['Biochimie', 'Jour même à 24 h'],
  ['Immunologie', '24 à 48 h'],
  ['Analyses délocalisées', '3 à 5 jours ouvrés'],
];

const rules = [
  'Ne communiquez jamais votre identifiant de dossier à un tiers.',
  'Un seul dossier est accessible par identifiant : celui du patient concerné.',
  'Une pièce d’identité est demandée pour tout retrait au laboratoire.',
  'Les résultats ne sont jamais envoyés à une adresse e-mail non vérifiée.',
];

export default function Resultats() {
  return (
    <>
      <PageHero
        eyebrow="Résultats en ligne"
        title="Consulter vos résultats en toute sécurité."
        description="Vos résultats biologiques sont des données de santé. Voici la procédure suivie par le laboratoire pour vous les transmettre de manière confidentielle."
      />

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-[1.25rem] border border-border/70 bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-primary">
                    <step.icon className="h-4 w-4" />
                  </span>
                  <span className="font-display text-sm text-primary/60">0{index + 1}</span>
                </div>
                <h2 className="mt-4 font-display text-xl leading-tight text-foreground">{step.title}</h2>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <h2 className="font-display text-2xl tracking-tight text-foreground">Confidentialité et accès</h2>
              </div>
              <ul className="mt-6 space-y-3.5">
                {rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-foreground/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                    {rule}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border border-border/70 bg-secondary/40 px-5 py-4 text-[12.5px] leading-relaxed text-muted-foreground">
                Vos résultats sont également transmis au professionnel de santé qui a prescrit les analyses, afin qu’il
                puisse les commenter avec vous. Un résultat ne s’interprète jamais seul : parlez-en avec votre médecin.
                Vos résultats antérieurs peuvent aussi être retrouvés dans « Mon espace santé », en complément de notre
                espace résultats.
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-[1.25rem] border border-border/70 bg-card p-6">
                <p className="eyebrow">Délais indicatifs</p>
                <ul className="mt-4 divide-y divide-border/60">
                  {delays.map(([label, value]) => (
                    <li key={label} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="text-[13px] text-muted-foreground">{label}</span>
                      <span className="text-[13px] text-foreground">{value}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">
                  Ces délais sont donnés à titre indicatif et peuvent varier selon les analyses prescrites.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-5 rounded-[1.5rem] bg-primary px-8 py-10 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl">Une question sur vos résultats ?</p>
              <p className="mt-1 text-[13px] text-primary-foreground/70">
                Présentez votre identifiant de dossier lors de votre appel ou de votre visite.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${contact.phoneHref}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-foreground px-5 py-2.5 text-[13px] font-medium text-primary"
              >
                <Phone className="h-3.5 w-3.5" /> {contact.phone}
              </a>
              <Link
                to="/#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-2.5 text-[13px] text-primary-foreground"
              >
                Nous écrire
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}