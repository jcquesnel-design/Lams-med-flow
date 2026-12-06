import PageHero from '@/components/site/PageHero';
import ContentSection from '@/components/site/ContentSection';
import { contact } from '@/data/site';

export default function MentionsLegales() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales."
        description="Ce site est un projet pédagogique. Le laboratoire LAMS est fictif et ne réalise aucune analyse biologique réelle."
      />

      <section className="py-16 md:py-20">
        <div className="container-page max-w-3xl space-y-8">
          <ContentSection title="Éditeur du site">
            <p>
              Laboratoire LAMS (Laboratoire d’Analyse Médicale de Santé), laboratoire de biologie médicale fictif.
              Adresse fictive : {contact.street}, {contact.postalCode} {contact.city}.
            </p>
            <p>
              Ce site a été réalisé dans le cadre d’un projet pédagogique. Il ne constitue pas une offre de soins et ne
              peut en aucun cas être utilisé comme laboratoire d’analyses.
            </p>
          </ContentSection>

          <ContentSection title="Directeur de la publication">
            <p>
              La direction de la publication est assurée, à titre fictif, par la direction du laboratoire LAMS. Aucune
              identité réelle n’est publiée sur ce site de démonstration.
            </p>
          </ContentSection>

          <ContentSection title="Hébergement">
            <p>
              Le site est hébergé sur une plateforme de création d’applications web. Les coordonnées complètes de
              l’hébergeur ne sont pas publiées dans le cadre de ce projet pédagogique.
            </p>
          </ContentSection>

          <ContentSection title="Propriété intellectuelle">
            <p>
              Les textes, visuels et éléments graphiques présentés sur ce site sont utilisés dans un cadre pédagogique.
              Toute reproduction à des fins commerciales est interdite.
            </p>
          </ContentSection>

          <ContentSection title="Contenu médical">
            <p>
              Les informations publiées sur ce site sont générales et ne remplacent ni une consultation, ni une
              prescription, ni l’interprétation d’un résultat par un professionnel de santé. Aucun résultat biologique
              n’est produit sur ce site.
            </p>
          </ContentSection>

          <ContentSection title="Contact">
            <p>
              Pour toute question relative au site : {contact.email} — {contact.phone}.
            </p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}