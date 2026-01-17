import { PDFDocument, StandardFonts } from 'pdf-lib';
import { TenderData, ComplianceResult } from '../types';

// Server-side PDF generator that returns a Buffer (Node-friendly)
export async function generateTenderPDFBuffer(
  data: TenderData,
  compliance: ComplianceResult
): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();

  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Cover page
  const page1 = pdfDoc.addPage([595, 842]); // A4-ish
  const { width } = page1.getSize();
  page1.drawText('TENDER SUBMISSION', {
    x: width / 2 - 120,
    y: 700,
    size: 20,
    font: helvetica
  });

  page1.drawText(`Tender Reference: ${data.tenderBasics.referenceNumber}`, {
    x: 80,
    y: 660,
    size: 12,
    font: helvetica
  });

  page1.drawText(`Submitted by: ${data.businessProfile.legalName}`, {
    x: 80,
    y: 640,
    size: 12,
    font: helvetica
  });

  // Business info page
  const page2 = pdfDoc.addPage([595, 842]);
  let y = 760;
  const gap = 18;
  const infoPairs: [string, string][] = [
    ['Legal Name', data.businessProfile.legalName],
    ['Registration Number', data.businessProfile.registrationNumber],
    ['Tax Number', data.businessProfile.taxNumber],
    ['VAT Number', data.businessProfile.vatNumber ?? 'Not provided'],
    ['B-BBEE Level', data.businessProfile.bbbeeLevel ?? 'Not provided'],
    ['Email', data.businessProfile.email],
    ['Phone', data.businessProfile.phone]
  ];

  for (const [k, v] of infoPairs) {
    page2.drawText(`${k}: ${v}`, { x: 50, y, size: 11, font: helvetica });
    y -= gap;
  }

  // Pricing page
  const page3 = pdfDoc.addPage([595, 842]);
  y = 760;
  const p = data.pricingData!;
  const pricingRows: [string, string][] = [
    ['Direct Costs', p.directCosts.toFixed(2)],
    ['Indirect Costs', p.indirectCosts.toFixed(2)],
    ['Base Cost', p.baseCost.toFixed(2)],
    ['Markup', `${p.markup}% (${p.markupAmount.toFixed(2)})`],
    ['Risk Buffer', `${p.riskBuffer}% (${p.riskAmount.toFixed(2)})`],
    ['Subtotal', p.subtotal.toFixed(2)],
    ['VAT (15%)', p.vat.toFixed(2)],
    ['TOTAL', p.total.toFixed(2)]
  ];
  for (const [k, v] of pricingRows) {
    page3.drawText(`${k}: R ${v}`, { x: 50, y, size: 11, font: helvetica });
    y -= gap;
  }

  // Compliance page
  const page4 = pdfDoc.addPage([595, 842]);
  page4.drawText(`Compliance Score: ${compliance.score}%`, {
    x: 50,
    y: 760,
    size: 12,
    font: helvetica
  });
  page4.drawText(`Status: ${compliance.status}`, {
    x: 50,
    y: 740,
    size: 12,
    font: helvetica
  });

  y = 700;
  for (const issue of compliance.issues) {
    const line = `${issue.severity} - ${issue.message} (${issue.points})`;
    page4.drawText(line, { x: 50, y, size: 10, font: helvetica });
    y -= 14;
    if (y < 60) {
      // Add new page if needed
      const pnew = pdfDoc.addPage([595, 842]);
      y = 800;
      // continue on pnew
      pnew.drawText('', { x: 50, y, size: 10, font: helvetica });
    }
  }

  const bytes = await pdfDoc.save();
  return Buffer.from(bytes);
}