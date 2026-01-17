import React, { useState } from 'react';
import { buildTenderPack } from '../buildTenderPack';
import { TenderData } from '../types';
import { calculatePricing } from '../pricing/calculatePricing';

// Minimal demo component to show usage
export const TenderDemo: React.FC = () => {
  const [result, setResult] = useState<any | null>(null);

  const sample: TenderData = {
    businessProfile: {
      legalName: 'Acme Engineering (Pty) Ltd',
      registrationNumber: '2000/000123/07',
      taxNumber: '1234567890',
      vatNumber: '4567890123',
      bbbeeLevel: '4',
      bbbeeCertificateDate: '2025-06-01',
      csdRegistered: true,
      taxClearanceValid: true,
      annualTurnover: 2500000,
      physicalAddress: '1 Industrial Way, Cape Town',
      email: 'info@acme.example',
      phone: '+27 21 555 1234',
      bank: 'BigBank',
      accountNumber: '1234567890',
      branchCode: '010101',
      signatoryName: 'Jane Supplier',
      signatoryPosition: 'Director'
    },
    tenderBasics: {
      referenceNumber: 'TND-2026-001',
      description: 'Supply and installation of fence',
      department: 'Public Works',
      closingDate: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString(), // in one week
      submissionAddress: 'Procurement Office, 10 Main St'
    },
    // Demonstrate pricingInput usage (build will compute the pricing)
    pricingInput: {
      directCosts: 100000,
      indirectCosts: 20000,
      markup: 10,
      riskBuffer: 5
    }
  };

  const onClick = () => {
    try {
      const out = buildTenderPack(sample, { autoDownload: true });
      setResult(out);
    } catch (err) {
      setResult({ error: String(err) });
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>TenderAssist Demo</h2>
      <p>Click to build tender pack for a sample tender (PDF download will be triggered in-browser).</p>
      <button onClick={onClick}>Build Tender Pack</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <pre>{JSON.stringify(result, null, 2)}</pre>
          {result.compliance && (
            <div>
              <strong>Status:</strong> {result.compliance.status} <br />
              <strong>Score:</strong> {result.compliance.score}
            </div>
          )}
        </div>
      )}
    </div>
  );
};