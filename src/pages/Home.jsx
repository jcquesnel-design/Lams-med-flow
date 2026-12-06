import Hero from '@/components/site/Hero';
import FactsStrip from '@/components/site/FactsStrip';
import LabStory from '@/components/site/LabStory';
import Specialities from '@/components/site/Specialities';
import AudiencesSection from '@/components/site/AudiencesSection';
import PatientJourney from '@/components/site/PatientJourney';
import Partners from '@/components/site/Partners';
import QualitySection from '@/components/site/QualitySection';
import AccessSection from '@/components/site/AccessSection';

export default function Home() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <LabStory />
      <Specialities />
      <AudiencesSection />
      <PatientJourney />
      <Partners />
      <QualitySection />
      <AccessSection />
    </>
  );
}