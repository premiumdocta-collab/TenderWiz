export type BusinessProfile = {
  legalName: string;
  registrationNumber: string;
  taxNumber: string;
  vatNumber?: string;
  bbbeeLevel?: string;
  bbbeeCertificateDate?: string;
  csdRegistered: boolean;
  taxClearanceValid: boolean;
  annualTurnover?: number;

  physicalAddress: string;
  email: string;
  phone: string;

  bank?: string;
  accountNumber?: string;
  branchCode?: string;

  signatoryName: string;
  signatoryPosition: string;
};

export type TenderBasics = {
  referenceNumber: string;
  description: string;
  department: string;
  closingDate: string;
  submissionAddress?: string;
  contactPerson?: string;
};

export type PricingInput = {
  directCosts: number;
  indirectCosts: number;
  markup: number;
  riskBuffer: number;
};

export type PricingData = {
  directCosts: number;
  indirectCosts: number;
  markup: number;
  riskBuffer: number;

  baseCost: number;
  markupAmount: number;
  riskAmount: number;
  subtotal: number;
  vat: number;
  total: number;
};

export type TenderData = {
  businessProfile: BusinessProfile;
  tenderBasics: TenderBasics;
  // pricingData can be provided (already calculated) OR pricingInput can be provided
  pricingData?: PricingData;
  pricingInput?: PricingInput;
};

export type ComplianceIssue = {
  id: string;
  severity: 'FAIL' | 'WARN' | 'INFO';
  message: string;
  explanation: string;
  remedy: string[];
  points: number;
  legalReference?: string | null;
};

export type ComplianceResult = {
  score: number;
  status: 'PASS' | 'REVIEW' | 'FAIL';
  issues: ComplianceIssue[];
  criticalIssues: ComplianceIssue[];
  warnings: ComplianceIssue[];
  info: ComplianceIssue[];
};