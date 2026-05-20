import { BriefcaseBusiness, DollarSign, TrendingUp, Wallet } from 'lucide-react';
import PortfolioChart from '../components/PortfolioChart';
import StatCard from '../components/StatCard';
import StockTable from '../components/StockTable';
import { mockStocks } from '../data/mock';

export default function Dashboard() {
  return <div className="space-y-7">
    <section className="flex flex-col justify-between gap-5 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 lg:flex-row lg:items-center">
      <div>
        <p className="mb-3 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300">Live investment workspace</p>
        <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white lg:text-6xl">Manage your portfolio with clarity and confidence.</h1>
        <p className="mt-4 max-w-2xl text-slate-400">Track holdings, monitor watchlists, analyze performance, and identify winning or losing positions from one polished MERN dashboard.</p>
      </div>
      <button className="rounded-2xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-300">Add Investment</button>
    </section>
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Investment" value="$28,430" icon={Wallet} note="Across 8 positions" />
      <StatCard title="Current Value" value="$32,890" icon={DollarSign} note="Updated from market data" />
      <StatCard title="Net Profit" value="+$4,460" icon={TrendingUp} note="+15.68% overall" />
      <StatCard title="Holdings" value="8 Stocks" icon={BriefcaseBusiness} note="4 sectors covered" />
    </section>
    <section className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]"><PortfolioChart /><StockTable stocks={mockStocks.slice(0,4)} /></section>
  </div>;
}
