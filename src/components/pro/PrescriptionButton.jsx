import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { downloadPrescriptionSheet } from '@/lib/prescriptionPdf';

export default function PrescriptionButton() {
  const [done, setDone] = useState(false);

  const handleClick = () => {
    downloadPrescriptionSheet();
    setDone(true);
  };

  return (
    <div>
      <button type="button" onClick={handleClick} className="btn-primary min-h-11 w-full justify-center sm:w-auto">
        <Download className="h-4 w-4" />
        Télécharger la fiche de prescription
      </button>
      <p className="mt-3 flex items-center gap-2 text-[12px] text-muted-foreground" aria-live="polite">
        {done ? (
          <>
            <Check className="h-3.5 w-3.5 text-primary" /> Fiche téléchargée au format PDF.
          </>
        ) : (
          'Fiche PDF à compléter par le prescripteur avant le prélèvement.'
        )}
      </p>
    </div>
  );
}