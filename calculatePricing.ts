export function calculatePricing(input: {
  directCosts: number;
  indirectCosts: number;
  markup: number;
  riskBuffer: number;
}) {
  const baseCost = input.directCosts + input.indirectCosts;
  const markupAmount = baseCost * (input.markup / 100);
  const riskAmount = baseCost * (input.riskBuffer / 100);
  const subtotal = baseCost + markupAmount + riskAmount;
  // VAT 15% exact rounding to 2 decimals
  const vat = Number((subtotal * 0.15).toFixed(2));
  const total = Number((subtotal + vat).toFixed(2));

  return {
    directCosts: input.directCosts,
    indirectCosts: input.indirectCosts,
    markup: input.markup,
    riskBuffer: input.riskBuffer,
    baseCost,
    markupAmount,
    riskAmount,
    subtotal,
    vat,
    total
  };
}