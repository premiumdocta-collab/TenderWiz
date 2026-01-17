import { calculatePricing } from '../pricing/calculatePricing';

test('calculatePricing computes vat and total correctly', () => {
  const r = calculatePricing({
    directCosts: 100,
    indirectCosts: 50,
    markup: 10, // 10%
    riskBuffer: 5 // 5%
  });

  // baseCost = 150
  expect(r.baseCost).toBe(150);
  // markup = 15, risk = 7.5, subtotal = 172.5
  expect(Number(r.markupAmount.toFixed(2))).toBeCloseTo(15.0);
  expect(Number(r.riskAmount.toFixed(2))).toBeCloseTo(7.5);
  expect(Number(r.subtotal.toFixed(2))).toBeCloseTo(172.5);
  // VAT 15% of 172.5 = 25.875 -> 25.88 when rounded to 2 dp, total = 198.38
  expect(r.vat).toBe(Number((172.5 * 0.15).toFixed(2)));
  expect(r.total).toBe(Number((172.5 + r.vat).toFixed(2)));
});