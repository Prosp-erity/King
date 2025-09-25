"use client";

import { useState, useEffect } from 'react';
import { Signal } from '../lib/trading-logic';

// This will be our main page, the dashboard for our trading signals.
export default function Home() {
  // We'll use state to store our signals, loading status, and any errors.
  const [signals, setSignals] = useState<Signal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSignals = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/market-data');
        if (!response.ok) {
          throw new Error('Failed to fetch market data');
        }
        const generatedSignals = await response.json();
        setSignals(generatedSignals);

      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSignals();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-start py-12 px-4 bg-gray-900 text-white">
      <div className="w-full max-w-4xl p-8 space-y-8 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white">
          ICT/SMC Trading Signals
        </h1>
        <p className="text-center text-gray-400">
          High-quality trading signals based on Smart Money Concepts.
        </p>

        {loading && <p className="text-center">Loading signals...</p>}
        {error && <p className="text-center text-red-500">Error: {error}</p>}

        {!loading && !error && signals.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Pair</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Type</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Entry Price</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Stop Loss</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Take Profit</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Reason</th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {signals.map((signal) => (
                  <tr key={signal.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{signal.pair}</td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${signal.type === 'BUY' ? 'text-green-500' : 'text-red-500'}`}>{signal.type}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{signal.entry}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{signal.stopLoss}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{signal.takeProfit}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{signal.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!loading && !error && signals.length === 0 && (
            <p className="text-center text-gray-400">No signals found. Check back later!</p>
        )}
      </div>
    </main>
  );
}
