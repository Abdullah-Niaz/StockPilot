import { motion } from 'framer-motion';

export default function StatCard({ title, value, icon: Icon, accent = 'text-emerald-400', note }) {
  return <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="glass card-hover rounded-3xl p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <h3 className="mt-2 text-2xl font-bold text-white">{value}</h3>
        {note && <p className="mt-2 text-xs text-slate-500">{note}</p>}
      </div>
      {Icon && <div className={`rounded-2xl bg-white/5 p-3 ${accent}`}><Icon size={24} /></div>}
    </div>
  </motion.div>;
}
