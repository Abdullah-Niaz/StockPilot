import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { chartData } from '../data/mock';

export default function PortfolioChart() {
  return <div className="glass rounded-3xl p-6">
    <div className="mb-5 flex items-center justify-between">
      <div><h2 className="text-lg font-semibold text-white">Portfolio Growth</h2><p className="text-sm text-slate-400">Demo weekly equity curve</p></div>
      <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">+18.2%</span>
    </div>
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs><linearGradient id="equity" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.35}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/></linearGradient></defs>
          <XAxis dataKey="name" stroke="#64748b" /><YAxis stroke="#64748b" /><Tooltip contentStyle={{ background: '#020617', border: '1px solid #334155', borderRadius: 14 }} />
          <Area type="monotone" dataKey="value" stroke="#22c55e" fill="url(#equity)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>;
}
