import React from 'react'
import { useState, useEffect } from 'react'
import Usemoney_api from './Hooks/Usemoney_api'

const CURRENCIES = ['USD', 'INR', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'AED', 'SGD', 'MYR'];

const CURRENCY_SYMBOLS = {
  USD: '$', INR: '₹', EUR: '€', GBP: '£', JPY: '¥',
  AUD: 'A$', CAD: 'C$', CHF: 'Fr', CNY: '¥', AED: 'د.إ', SGD: 'S$', MYR: 'RM'
};

const CURRENCY_FLAGS = {
  USD: '🇺🇸', INR: '🇮🇳', EUR: '🇪🇺', GBP: '🇬🇧', JPY: '🇯🇵',
  AUD: '🇦🇺', CAD: '🇨🇦', CHF: '🇨🇭', CNY: '🇨🇳', AED: '🇦🇪', SGD: '🇸🇬', MYR: '🇲🇾'
};

const App = () =>{
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(0);
  const [rate, setRate] = useState(null);

  const data = Usemoney_api(from);

  useEffect(() => {
    if (data) {
      const exchangeRate = data[to.toLowerCase()];
      if (exchangeRate) {
        setRate(exchangeRate);
        setResult((amount * exchangeRate).toFixed(4));
      }
    }
  }, [from, to, amount, data]);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const [copied, setCopied] = useState(false);

const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // reset after 2s
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">

      {/* Card */}
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl">

        {/* Header */}
        <div className="mb-8">
          <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
            Live Rates
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-white tracking-tight">
            Currency{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">
              Converter
            </span>
          </h1>
        </div>

        {/* Amount Input */}
        <div className="mb-6">
          <label className="block text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            Amount
          </label>
          <input
            type="number"
            min={0}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="0"
            className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-5 py-4 text-3xl font-mono font-medium text-white outline-none focus:border-indigo-500 transition placeholder-gray-600"
          />
        </div>

        {/* From / Swap / To */}
        <div className="flex items-end gap-3 mb-8">

          {/* From */}
          <div className="flex-1">
            <label className="block text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
              From
            </label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3.5 text-base font-semibold text-white outline-none focus:border-indigo-500 transition cursor-pointer appearance-none"
            >
              {CURRENCIES.map(c => (
                <option key={c} value={c}>{CURRENCY_FLAGS[c]} {c}</option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <button
            onClick={handleSwap}
            className="mb-0.5 w-12 h-12 flex items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xl hover:bg-indigo-500/20 hover:rotate-180 transition-all duration-300 flex-shrink-0"
          >
            ⇄
          </button>

          {/* To */}
          <div className="flex-1">
            <label className="block text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
              To
            </label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3.5 text-base font-semibold text-white outline-none focus:border-indigo-500 transition cursor-pointer appearance-none"
            >
              {CURRENCIES.map(c => (
                <option key={c} value={c}>{CURRENCY_FLAGS[c]} {c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mb-8" />

        {/* Result Box */}
        <div className="bg-gradient-to-br from-indigo-500/10 to-pink-500/5 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
          {/* Top shine line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">
            Converted Amount
          </p>

          <div className="flex items-center justify-between">
            <p className="font-mono text-4xl text-white">
              {CURRENCY_SYMBOLS[to]}{result}
            </p>
            <button
              onClick={handleCopy}
              className="text-sm px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition"
            >
              {copied ? '✅ Copied!' : '📋 Copy'}
            </button>
          </div>

        {/* Footer */}
        <p className="mt-5 text-center text-xs text-gray-700 tracking-wide font-mono">
          powered by fawazahmed0 currency api
        </p>

      </div>

    </div>

    </div>
  );
}

export default App