import { Link } from 'react-router-dom';
import PageHero from '@/components/site/PageHero';
import ContentSection from '@/components/site/ContentSection';
import { contact } from '@/data/site';

export default function Confidentialite() {
  return (
    <>
      <PageHero
        eyebrow="Données personnelles"
        title="Politique de confidentialité."
        description="Ce site de démonstration collecte uniquement les informations que vous saisissez dans les formulaires de contact et de rendez-vous."
      />

      <section className="py-16 md:py-20">
        <div className="container-page max-w-3xl space-y-8">
          <ContentSection title="Responsable du traitement">
            <p>
              Les données transmises via ce site sont traitées par le laboratoire LAMS, laboratoire fictif créé pour un
              projet pédagogique. Contact : {contact.email}.
            </p>
          </ContentSection>

          <ContentSection title="Données collectées">
            <p>
              Formulaire de contact : nom, adresse e-mail, téléphone facultatif, profil, objet et message.
              Formulaire de rendez-vous : nom, adresse e-mail, téléphone facultatif, motif, date, créneau et précisions
              éventuelles.
            </p>
            <p>
              Aucune donnée de santé, aucun résultat biologique et aucun identifiant de paiement ne sont demandés sur ce
              site.
            </p>
          </ContentSection>

          <ContentSection title="Finalité et base légale">
            <p>
              Ces données servent uniquement à répondre à votre demande ou à organiser votre rendez-vous. Elles
              reposent sur votre consentement, exprimé par l’envoi du formulaire.
            </p>
          </ContentSection>

          <ContentSection title="Durée de conservation">
            <p>
              Les demandes de contact et les rendez-vous sont conservés le temps nécessaire au traitement de la demande,
              puis supprimés. Dans le cadre de ce projet pédagogique, les données de démonstration peuvent être effacées
              à tout moment.
            </p>
          </ContentSection>

          <ContentSection title="Vos droits">
            <p>
              Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à{' '}
              {contact.email}. Vous pouvez également introduire une réclamation auprès de la CNIL.
            </p>
          </ContentSection>

          <ContentSection title="Cookies">
            <p>
              Ce site n’utilise aucun cookie publicitaire ni traceur publicitaire. Seuls les éléments techniques
              nécessaires à la connexion à l’espace d’administration sont stockés dans votre navigateur.
            </p>
          </ContentSection>

          <p className="text-[13px] leading-relaxed text-muted-foreground">
            Pour en savoir plus sur l’éditeur du site, consultez les{' '}
            <Link to="/mentions-legales" className="text-primary hover:underline">
              mentions légales
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}