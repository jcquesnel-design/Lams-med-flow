import { jsPDF } from 'jspdf';
import { contact } from '@/data/site';
import { analyses } from '@/data/analyses';

const LEFT = 18;
const WIDTH = 174;
const COLUMN = 88;
const ROW = 5.8;
const ITEMS_START = 142;

const exams = analyses
  .filter((item) => item.category === 'Biochimie' || item.category === 'Immunologie')
  .map((item) => item.name.replace(/œ/g, 'oe'));

function field(doc, label, y, x = LEFT, width = WIDTH) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(110);
  doc.text(label, x, y);
  doc.setDrawColor(190);
  doc.setLineWidth(0.2);
  doc.line(x, y + 2, x + width, y + 2);
}

function sectionTitle(doc, text, y) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(20, 60, 54);
  doc.text(text, LEFT, y);
}

function fitText(doc, text, maxWidth) {
  if (doc.getTextWidth(text) <= maxWidth) return text;
  let value = text;
  while (value.length > 1 && doc.getTextWidth(`${value}...`) > maxWidth) {
    value = value.slice(0, -1);
  }
  return `${value.trim()}...`;
}

function checkbox(doc, x, y) {
  doc.setDrawColor(120);
  doc.setLineWidth(0.25);
  doc.rect(x, y - 2.6, 3, 3);
}

export function downloadPrescriptionSheet() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  doc.setTextColor(20, 60, 54);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.text('LAMS', LEFT, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(90);
  doc.text("Laboratoire d'Analyse Médicale de Santé", LEFT, 24);
  doc.text(`${contact.street} - ${contact.postalCode} ${contact.city}`, LEFT, 29);
  doc.text(`${contact.phone} - ${contact.email}`, LEFT, 34);

  doc.setDrawColor(20, 60, 54);
  doc.setLineWidth(0.5);
  doc.line(LEFT, 39, LEFT + WIDTH, 39);

  doc.setTextColor(20, 60, 54);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Fiche de prescription', LEFT, 49);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(110);
  doc.text("À compléter par le prescripteur, puis à remettre au laboratoire avec l'ordonnance.", LEFT, 54);

  sectionTitle(doc, 'Patient', 65);
  field(doc, 'Nom', 72, LEFT, 84);
  field(doc, 'Prénom', 72, LEFT + 92, 82);
  field(doc, 'Date de naissance', 80, LEFT, 84);
  field(doc, 'Date de prélèvement souhaitée', 80, LEFT + 92, 82);
  field(doc, 'À jeun / conditions particulières', 88, LEFT, WIDTH);

  sectionTitle(doc, 'Prescripteur', 100);
  field(doc, 'Nom', 107, LEFT, 84);
  field(doc, 'N° RPPS', 107, LEFT + 92, 82);
  field(doc, 'Structure / adresse', 115, LEFT, WIDTH);
  field(doc, 'Téléphone', 123, LEFT, 84);

  checkbox(doc, LEFT + 92, 123);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(60);
  doc.text('Urgent', LEFT + 97, 123);

  sectionTitle(doc, 'Analyses demandées', 135);

  const rows = Math.ceil(exams.length / 2);
  exams.forEach((name, index) => {
    const column = index < rows ? 0 : 1;
    const row = index < rows ? index : index - rows;
    const x = LEFT + column * COLUMN;
    const y = ITEMS_START + row * ROW;

    checkbox(doc, x, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(40);
    doc.text(fitText(doc, name, 78), x + 5, y);
  });

  sectionTitle(doc, 'Signature et cachet', 240);
  doc.setDrawColor(190);
  doc.setLineWidth(0.25);
  doc.rect(LEFT, 244, WIDTH, 24);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(130);
  doc.text(
    "Document de démonstration, laboratoire fictif, réalisé dans le cadre d'un projet pédagogique.",
    LEFT,
    286
  );

  doc.save('fiche-prescription-lams.pdf');
}