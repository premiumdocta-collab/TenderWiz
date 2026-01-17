// Deterministic rule set. Replace or extend entries with your canonical spec text as needed.
// Each rule has: id, severity, points (negative for penalties), message, explanation, remedy[], check(data) => boolean, optional legalReference.
export const rules = [
  {
    id: 'TAX_CLEARANCE_MISSING',
    severity: 'FAIL',
    points: -30,
    legalReference: 'Treasury Regulation 16A9.2(c)',
    check: (d: any) => !d.businessProfile.taxClearanceValid,
    message: 'Valid tax clearance certificate missing',
    explanation: 'A valid SARS tax clearance certificate is required for tendering.',
    remedy: [
      'Apply via SARS eFiling',
      'Ensure certificate is < 12 months old',
      'Attach original or certified copy'
    ]
  },
  {
    id: 'PRICE_IS_ZERO',
    severity: 'FAIL',
    points: -50,
    check: (d: any) => {
      const t = d.pricingData;
      return !t || t.total <= 0;
    },
    message: 'Total bid price is zero or negative',
    explanation: 'A bid with zero pricing is invalid.',
    remedy: ['Complete all cost fields', 'Verify VAT calculation']
  },
  {
    id: 'CSD_NOT_REGISTERED',
    severity: 'FAIL',
    points: -20,
    check: (d: any) => !d.businessProfile.csdRegistered,
    message: 'CSD registration missing',
    explanation: 'CSD (Central Supplier Database) registration is required for many public tenders.',
    remedy: ['Register on CSD', 'Provide CSD summary report']
  },
  {
    id: 'B-BBEE_DOCUMENT_MISSING',
    severity: 'WARN',
    points: -10,
    check: (d: any) => !d.businessProfile.bbbeeLevel,
    message: 'B-BBEE level not provided',
    explanation: 'Providing a B-BBEE level can affect scoring in many tenders.',
    remedy: ['Attach valid B-BBEE certificate or affidavit']
  },
  {
    id: 'VAT_NUMBER_MISSING_WHEN_REQUIRED',
    severity: 'WARN',
    points: -5,
    check: (d: any) => {
      // If turnover > threshold (e.g., 1M) and VAT number missing => warn (threshold is illustrative)
      const turnover = d.businessProfile.annualTurnover ?? 0;
      return turnover > 1000000 && !d.businessProfile.vatNumber;
    },
    message: 'VAT number missing for larger supplier',
    explanation: 'Large suppliers usually must be VAT-registered.',
    remedy: ['Provide VAT registration number']
  },
  {
    id: 'SIGNATORY_DETAILS_MISSING',
    severity: 'FAIL',
    points: -25,
    check: (d: any) =>
      !d.businessProfile.signatoryName || !d.businessProfile.signatoryPosition,
    message: 'Authorised signatory details missing',
    explanation: 'Tender submission requires an authorised signatory.',
    remedy: ['Provide signatory name and position', 'Attach proof of authority']
  },
  {
    id: 'SUBMISSION_ADDRESS_MISSING',
    severity: 'WARN',
    points: -5,
    check: (d: any) => !d.tenderBasics.submissionAddress,
    message: 'Submission address not provided',
    explanation: 'Provide a submission address if physical submission is required.',
    remedy: ['Add submission address', 'Confirm electronic submission method if applicable']
  },
  {
    id: 'CLOSING_DATE_PASSED',
    severity: 'FAIL',
    points: -50,
    check: (d: any) => {
      const str = d.tenderBasics.closingDate;
      if (!str) return false;
      const then = new Date(str).setHours(23, 59, 59, 999);
      const now = Date.now();
      return then < now;
    },
    message: 'Tender closing date has already passed',
    explanation: 'Submission after the closing date is invalid.',
    remedy: ['Confirm tender dates', 'Do not submit after closing date']
  }
  // Add or replace with the exact rules from your legal/spec doc as required.
];