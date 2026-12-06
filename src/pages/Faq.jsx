import PageHero from '@/components/site/PageHero';
import PageCta from '@/components/site/PageCta';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { faqGroups } from '@/data/faq';

export default function Faq() {
  return (
    <>
      <PageHero
        eyebrow="Questions fréquentes"
        title="Les réponses aux questions les plus courantes."
        description="Résultats, délais, remboursement et prise en charge des mineurs : l’essentiel avant votre venue au laboratoire."
      />

      <section className="py-16 md:py-20">
        <div className="container-page max-w-3xl">
          <div className="space-y-10">
            {faqGroups.map((group) => (
              <div key={group.id}>
                <h2 className="font-display text-2xl tracking-tight text-foreground">{group.title}</h2>
                <Accordion type="single" collapsible className="mt-4 rounded-2xl border border-border/70 bg-card px-5">
                  {group.items.map((item, index) => (
                    <AccordionItem
                      key={item.q}
                      value={`${group.id}-${index}`}
                      className={index === group.items.length - 1 ? 'border-b-0' : ''}
                    >
                      <AccordionTrigger className="min-h-11 py-4 text-left text-[13.5px] text-foreground hover:no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 text-[13px] leading-relaxed text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>

          <p className="mt-10 rounded-2xl border border-border/70 bg-secondary/40 px-5 py-4 text-[12.5px] leading-relaxed text-muted-foreground">
            Vous ne trouvez pas votre réponse ? Le secrétariat répond aux questions pratiques, mais ne communique aucun
            résultat ni aucune interprétation médicale par téléphone.
          </p>
        </div>
      </section>

      <PageCta
        title="Une autre question ?"
        description="Écrivez-nous via le formulaire de contact ou appelez directement le laboratoire."
        primary={{ label: 'Nous contacter', to: '/contact' }}
        secondary={{ label: 'Prendre rendez-vous', to: '/rendez-vous' }}
      />
    </>
  );
}