import { buildTenderPack } from '../buildTenderPack';
import { TenderData } from '../types';

test('buildTenderPack computes pricing and returns ok when no critical issues', () => {
  const data: TenderData = {
    businessProfile: {
      legalName: 'Good Co',
      registrationNumber: '111',
      taxNumber: '222',
      csdRegistered: true,
      taxClearanceValid: true,
      physicalAddress: 'Addr',
      email: 'a@b.com',
      phone: '010',
      signatoryName: 'John',
      signatoryPosition: 'CEO'
    } as any,
    tenderBasics: {
      referenceNumber: 'T1',
      description: 'Desc',
      department: 'Dept',
      closingDate: new Date(Date.now() + 10000000).toISOString()
    },
    pricingInput: {
      directCosts: 1000,
      indirectCosts: 100,
      markup: 10,
      riskBuffer: 5
    }
  };

  const out = buildTenderPack(data, { skipPdf: true });
  expect(out.ok).toBe(true);
  expect(out.compliance).toBeDefined();
  expect(out.tender.pricingData).toBeDefined();
});