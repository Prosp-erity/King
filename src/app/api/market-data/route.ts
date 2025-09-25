import { NextResponse } from 'next/server';
import { findFVGs, Candlestick } from '@/lib/trading-logic';

const COINGECKO_API_BASE_URL = 'https://api.coingecko.com/api/v3';

const assets = [
  { id: 'bitcoin', symbol: 'BTC' },
  { id: 'ethereum', symbol: 'ETH' },
];

export async function GET() {
  try {
    const signals = [];

    for (const asset of assets) {
      const response = await fetch(`${COINGECKO_API_BASE_URL}/coins/${asset.id}/ohlc?vs_currency=usd&days=30`);
      if (!response.ok) {
        console.error(`Failed to fetch data for ${asset.symbol}: ${response.statusText}`);
        continue; // Skip to the next asset
      }
      const ohlcData = await response.json();

      const candlesticks: Candlestick[] = ohlcData.map((d: number[]) => ({
        timestamp: d[0],
        open: d[1],
        high: d[2],
        low: d[3],
        close: d[4],
      }));

      const fvgs = findFVGs(candlesticks);

      signals.push(...fvgs.map(fvg => ({ ...fvg, pair: `${asset.symbol}/USD` })));
    }

    return NextResponse.json(signals);
  } catch (error) {
    if (error instanceof Error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: 'An unknown error occurred' }, { status: 500 });
  }
}
