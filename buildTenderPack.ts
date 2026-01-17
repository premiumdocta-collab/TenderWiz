import { calculatePricing } from './pricing/calculatePricing';
import { validateCompliance } from './compliance/engine';
import { generateTenderPDF } from './pdf/generateTenderPDF';
import { TenderData, PricingData, PricingInput } from './types';

export type BuildResult =
  | { ok: true; compliance: any; filename?: string; tender: TenderData }
  | { ok: false; compliance: any; tender: TenderData };

export function buildTenderPack(
  input: TenderData,
  options?: { autoDownload?: boolean; skipPdf?: boolean }
): BuildResult {
  // Resolve pricingData: accept precomputed pricingData or compute from pricingInput
  let tender = { ...input } as TenderData;

  if (!tender.pricingData) {
    const pricingInput = (tender as any).pricingInput as PricingInput | undefined;
    if (!pricingInput) {
      throw new Error(
        'No pricingData provided. Provide either pricingData or pricingInput (directCosts, indirectCosts, markup, riskBuffer).'
      );
    }
    tender.pricingData = calculatePricing(pricingInput) as PricingData;
  }

  const compliance = validateCompliance(tender);

  if (compliance.criticalIssues.length > 0) {
    return {
      ok: false,
      compliance,
      tender
    };
  }

  // Skip PDF generation if requested (useful in tests / server-side)
  if (options?.skipPdf) {
    return {
      ok: true,
      compliance,
      tender
    };
  }

  const filename = generateTenderPDF(tender, compliance);

  // autoDownload flag intentionally not required because generateTenderPDF tries to save in browser
  return {
    ok: true,
    compliance,
    filename,
    tender
  };
}