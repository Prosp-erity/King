import { findFVGs, Candlestick } from './trading-logic';

describe('findFVGs', () => {
  it('should find a bullish FVG', () => {
    const candles: Candlestick[] = [
      { timestamp: 1, open: 100, high: 110, low: 90, close: 105 },
      { timestamp: 2, open: 105, high: 115, low: 100, close: 110 },
      { timestamp: 3, open: 120, high: 130, low: 115, close: 125 },
    ];
    const fvgs = findFVGs(candles);
    expect(fvgs).toHaveLength(1);
    expect(fvgs[0].type).toBe('BUY');
    expect(fvgs[0].entry).toBe(110);
    expect(fvgs[0].stopLoss).toBe(90);
    expect(fvgs[0].takeProfit).toBe(130);
  });

  it('should find a bearish FVG', () => {
    const candles: Candlestick[] = [
      { timestamp: 1, open: 130, high: 135, low: 120, close: 125 },
      { timestamp: 2, open: 125, high: 130, low: 115, close: 120 },
      { timestamp: 3, open: 110, high: 115, low: 100, close: 105 },
    ];
    const fvgs = findFVGs(candles);
    expect(fvgs).toHaveLength(1);
    expect(fvgs[0].type).toBe('SELL');
    expect(fvgs[0].entry).toBe(120);
    expect(fvgs[0].stopLoss).toBe(135);
    expect(fvgs[0].takeProfit).toBe(100);
  });

  it('should not find any FVGs if the conditions are not met', () => {
    const candles: Candlestick[] = [
      { timestamp: 1, open: 100, high: 110, low: 90, close: 105 },
      { timestamp: 2, open: 105, high: 115, low: 100, close: 110 },
      { timestamp: 3, open: 110, high: 120, low: 105, close: 115 },
    ];
    const fvgs = findFVGs(candles);
    expect(fvgs).toHaveLength(0);
  });

  it('should handle an empty array of candles', () => {
    const candles: Candlestick[] = [];
    const fvgs = findFVGs(candles);
    expect(fvgs).toHaveLength(0);
  });

  it('should handle an array with less than 3 candles', () => {
    const candles: Candlestick[] = [
      { timestamp: 1, open: 100, high: 110, low: 90, close: 105 },
      { timestamp: 2, open: 105, high: 115, low: 100, close: 110 },
    ];
    const fvgs = findFVGs(candles);
    expect(fvgs).toHaveLength(0);
  });
});
