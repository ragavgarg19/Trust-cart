import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onAnalyze: (url: string) => void;
}

export function Hero({ onAnalyze }: HeroProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url);
    }
  };

  return (
    <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center min-h-[calc(100vh-64px)] justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-[#0A0A0A] mb-8">
          Don't Get Fooled.<br />
          <span className="text-gray-400">Buy Wisely.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
          Paste any e-commerce product link. Our AI instantly analyzes thousands of reviews to detect bots, fake praise, and hidden red flags.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-20 group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-accent transition-colors" />
          </div>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste Amazon or Flipkart URL here..."
            className="w-full pl-14 pr-36 py-5 text-lg bg-white border border-gray-200 rounded-full focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all shadow-sm"
            required
          />
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 px-8 bg-accent text-white font-medium rounded-full hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            Analyze
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </motion.div>

      {/* Wireframe Preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="w-full max-w-5xl mx-auto relative perspective-1000"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
        <div className="border border-gray-200 rounded-2xl bg-white p-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transform rotate-x-12 scale-95 opacity-50 pointer-events-none">
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1 border border-gray-100 rounded-xl p-6 bg-gray-50/50 h-48 flex flex-col justify-between">
              <div className="w-1/2 h-4 bg-gray-200 rounded" />
              <div className="w-3/4 h-12 bg-gray-200 rounded" />
            </div>
            <div className="col-span-2 border border-gray-100 rounded-xl p-6 bg-gray-50/50 h-48 flex flex-col justify-between">
              <div className="w-1/3 h-4 bg-gray-200 rounded" />
              <div className="w-full h-24 bg-gray-200 rounded" />
            </div>
            <div className="col-span-3 border border-gray-100 rounded-xl p-6 bg-gray-50/50 h-32 flex flex-col justify-between">
              <div className="w-1/4 h-4 bg-gray-200 rounded" />
              <div className="w-full h-12 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Social Proof */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-24 w-full max-w-3xl mx-auto border-t border-gray-100 pt-8"
      >
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">Supported Platforms</p>
        <div className="flex justify-center items-center gap-12 opacity-40 grayscale">
          <span className="font-bold text-xl tracking-tight">amazon</span>
          <span className="font-bold text-xl tracking-tight">Flipkart</span>
          <span className="font-bold text-xl tracking-tight">Myntra</span>
          <span className="font-bold text-xl tracking-tight">Etsy</span>
        </div>
      </motion.div>
    </section>
  );
}
