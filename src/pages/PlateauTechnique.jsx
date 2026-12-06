import { Link } from 'react-router-dom';
import { Workflow, FlaskConical, Microscope, Thermometer, ShieldCheck, MonitorSmartphone, CalendarCheck } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import { Image } from '@/components/ui/image';
import { images } from '@/data/site';

const equipment = [
  {
    icon: Workflow,
    title: 'Chaîne préanalytique',
    text: 'Tri, centrifugation et aliquotage automatisés des tubes dès la réception, pour limiter les manipulations et sécuriser l’identification.',
  },
  {
    icon: FlaskConical,
    title: 'Automates de biochimie',
    text: 'Dosages enzymatiques, colorimétriques et ioniques réalisés en série, avec contrôle de la gamme de mesure sur chaque série.',
  },
  {
    icon: Microscope,
    title: 'Immunoanalyse',
    text: 'Technologie de chimiluminescence pour les sérologies, les hormones et les marqueurs immunologiques, avec une sensibilité élevée.',
  },
  {
    icon: Thermometer,
    title: 'Centrifugeuses réfrigérées',
    text: 'Séparation des sérums et plasmas à température maîtrisée, indispensable à la stabilité de certains analytes.',
  },
  {
    icon: ShieldCheck,
    title: 'Chaîne du froid',
    text: 'Enceintes réfrigérées et enregistreurs de température continus, avec alarme en cas d’écart et relevés conservés.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Système d’information',
    text: 'Identification par code-barres, suivi du statut de chaque échantillon et traçabilité des résultats jusqu’à la validation.',
  },
];

const controls = [
  ['Contrôle qualité interne', 'Des contrôles sont passés à chaque série analytique, avant tout dosage de patient.'],
  ['Évaluation externe', 'Participation à des programmes de contrôle qualité inter-laboratoires pour chaque discipline.'],
  ['Maintenance préventive', 'Planning de maintenance et de vérification métrologique suivi par le responsable qualité.'],
  ['Validation biologique', 'Chaque résultat est vérifié et validé par un biologiste avant sa mise à disposition.'],
];

export default function PlateauTechnique() {
  return (
    <>
      <PageHero
        eyebrow="Plateau technique"
        title="Des équipements choisis pour la fiabilité du résultat."
        description="Notre plateau technique réunit une chaîne préanalytique automatisée, des automates de biochimie et d’immunoanalyse, et un système d’information qui trace chaque échantillon."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="aspect-[16/10] overflow-hidden rounded-[2rem] bg-muted">
              <Image
                src={images.analyzer}
                alt="Automate d’analyse du plateau technique"
                fittingType="fill"
                className="h-full w-full"
              />
            </div>
          </div>
          <div className="md:col-span-5">
            <p className="eyebrow">Organisation</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-foreground">
              Un seul laboratoire, un circuit court.
            </h2>
            <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
              Parce que la préparation et l’analyse sont réalisées sur place, chaque échantillon reste dans un circuit
              tracé et sécurisé, de l’accueil jusqu’à la validation. Les analyses qui dépassent notre périmètre suivent
              un conditionnement dédié vers nos laboratoires partenaires.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border/70 pt-6">
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">Préparation</p>
                <p className="mt-1.5 text-sm text-foreground">Sur place</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">Validation</p>
                <p className="mt-1.5 text-sm text-foreground">Biologiste</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-16 md:py-20">
        <div className="container-page">
          <h2 className="font-display text-3xl tracking-tight text-foreground">Les équipements</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item) => (
              <div key={item.title} className="bg-card p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-primary">
                  <item.icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-display text-xl leading-tight text-foreground">{item.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">Maîtrise analytique</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-foreground">
              La précision se vérifie à chaque étape.
            </h2>
            <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
              Les performances des automates sont surveillées quotidiennement. Un résultat n’est jamais rendu sans
              contrôle de la série analytique et validation du biologiste.
            </p>
          </div>
          <div className="md:col-span-7">
            <div className="divide-y divide-border/60 rounded-[1.25rem] border border-border/70 bg-card">
              {controls.map(([title, text]) => (
                <div key={title} className="px-6 py-5">
                  <p className="text-[14px] text-foreground">{title}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/analyses" className="btn-ghost">
                Voir le catalogue
              </Link>
              <Link to="/rendez-vous" className="btn-primary">
                <CalendarCheck className="h-4 w-4" /> Prendre rendez-vous
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}