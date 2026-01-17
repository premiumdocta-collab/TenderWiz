import { validateCompliance } from '../compliance/engine';
import { TenderData } from '../types';

const baseData: TenderData = {
  businessProfile: {
    legalName: 'Test Co',
    registrationNumber: '123',
    taxNumber: '123',
    csdRegistered: false,
    taxClearanceValid: false,
    physicalAddress: '',
    email: '',
    phone: '',
    signatoryName: '',
    signatoryPosition: ''
  } as any,
  tenderBasics: {
    referenceNumber: 'X',
    description: 'Y',
    department: 'Z',
    closingDate: new Date(Date.now() + 10000000).toISOString()
  },
  pricingData: {
    directCosts: 100,
    indirectCosts: 0,
    markup: 0,
    riskBuffer: 0,
    baseCost: 100,
    markupAmount: 0,
    riskAmount: 0,
    subtotal: 100,
    vat: 15,
    total: 115
  }
};

test('validateCompliance returns FAIL when tax clearance missing and signatory missing', () => {
  const res = validateCompliance(baseData);
  expect(res.criticalIssues.length).toBeGreaterThanOrEqual(1);
  const ids = res.criticalIssues.map((i) => i.id);
  expect(ids).toContain('TAX_CLEARANCE_MISSING');
  expect(res.status).toBe('FAIL');
});