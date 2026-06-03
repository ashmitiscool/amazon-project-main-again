import { formatCurrency } from "../../scripts/utils/money.js";

describe('Test suite: formatCurrency', () => {
  it('converts cents to dollars', () => {
    expect(formatCurrency(2095)).toEqual('20.95');
  });
  it('works with 0', () => {
    expect(formatCurrency(0)).toEqual('0.00');
  })
  describe('rounds off to the nearest decimal (2 cases)', () => {
    it('round off to next decimal', () => {
      expect(formatCurrency(2000.5)).toEqual('20.01');
    })
    it('round off to same decimal', () => {
      expect(formatCurrency(2000.4)).toEqual('20.00');
    })
  })
  
});