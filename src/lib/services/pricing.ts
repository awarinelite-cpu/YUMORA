/** Total = base price + add-ons, times quantity. Money is whole naira. The server must recompute this; never trust client totals. */
export function lineTotal(base: number, addOns: number[], qty: number): number {
  return (base + addOns.reduce((a, b) => a + b, 0)) * Math.max(1, qty);
}
export function commission(gross: number, ratePercent: number): number {
  return Math.round((gross * ratePercent) / 100);
}
export const naira = (n: number) => '₦' + Math.round(n).toLocaleString('en-NG');
