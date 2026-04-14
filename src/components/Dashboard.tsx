import React from 'react';
import { motion } from 'motion/react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';

const donutData = [
  { name: 'Genuine', value: 78 },
  { name: 'Suspicious', value: 22 },
];
const donutColors = ['#10B981', '#EF4444']; // Emerald Green, Red

const timelineData = [
  { date: 'Oct 1', reviews: 12 },
  { date: 'Oct 5', reviews: 15 },
  { date: 'Oct 10', reviews: 18 },
  { date: 'Oct 15', reviews: 140 }, // Spike
  { date: 'Oct 20', reviews: 20 },
  { date: 'Oct 25', reviews: 17 },
  { date: 'Oct 30', reviews: 19 },
];

export function Dashboard() {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto min-h-[calc(100vh-64px)]">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0A0A0A] mb-2">Analysis Results</h2>
          <p className="text-gray-500 font-mono text-sm">Target: amazon.com/dp/B08N5WRWNW</p>
        </div>
        <button className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Top Left: Trust Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bento-card col-span-1 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Trust Score</h3>
            <p className="text-xs text-gray-400 mb-6">Based on 4,281 reviews</p>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-7xl font-bold tracking-tighter text-accent-green leading-none">82</span>
            <span className="text-2xl font-bold text-gray-300 mb-1">/100</span>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-accent-green bg-accent-green/10 w-fit px-3 py-1.5 rounded-full">
            <CheckCircle2 className="w-4 h-4" />
            Generally Safe
          </div>
        </motion.div>

        {/* Top Right: Volume & Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bento-card col-span-1 md:col-span-2 flex flex-col"
        >
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Review Authenticity</h3>
          </div>
          <div className="flex-1 flex items-center">
            <div className="w-1/2 h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={donutColors[index % donutColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: 'none' }}
                    itemStyle={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 pl-8 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full bg-accent-green" />
                  <span className="font-medium text-[#0A0A0A]">Genuine Reviews</span>
                </div>
                <span className="font-mono text-2xl font-bold text-[#0A0A0A]">78%</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full bg-accent-red" />
                  <span className="font-medium text-[#0A0A0A]">Fake/Suspicious</span>
                </div>
                <span className="font-mono text-2xl font-bold text-[#0A0A0A]">22%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Left: Sentiment Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bento-card col-span-1 md:col-span-2"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Review Velocity</h3>
            <div className="flex items-center gap-1 text-xs font-medium text-accent-red bg-accent-red/10 px-2 py-1 rounded">
              <AlertTriangle className="w-3 h-3" />
              Spike detected Oct 15
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#9CA3AF' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#9CA3AF' }}
                />
                <Tooltip
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: 'none', fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                />
                <Bar 
                  dataKey="reviews" 
                  fill="#0A0A0A" 
                  radius={[4, 4, 0, 0]} 
                  activeBar={{ fill: '#2563EB' }} // Electric Blue on hover/active
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Bottom Right: Red Flags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bento-card col-span-1 flex flex-col"
        >
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">Detected Anomalies</h3>
          <div className="flex-1 space-y-4">
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-accent-red shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-[#0A0A0A] text-sm mb-1">Unverified Purchases</h4>
                <p className="text-xs text-gray-600 leading-relaxed">30% of 5-star reviews lack verified purchase badges.</p>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-gray-100 flex gap-3">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-[#0A0A0A] text-sm mb-1">Repetitive Phrasing</h4>
                <p className="text-xs text-gray-600 leading-relaxed">Exact phrase "exceeded my expectations" found in 54 separate reviews.</p>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-gray-100 flex gap-3">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-[#0A0A0A] text-sm mb-1">Velocity Anomaly</h4>
                <p className="text-xs text-gray-600 leading-relaxed">Unnatural spike of 140 positive reviews on Oct 15.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
