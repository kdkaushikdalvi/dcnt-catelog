/** Summary statistic card. */
export default function DashboardCard({ icon: Icon, label, value, hint, accent = false }) {
  return (
    <div className={`card relative overflow-hidden p-5 ${accent ? 'bg-navy-800 text-white border-navy-800' : ''}`}>
      <div className={`absolute -right-5 -top-5 h-20 w-20 rotate-45 ${accent ? 'bg-brand-yellow/20' : 'bg-ice'}`} />
      <div className="relative flex items-start justify-between">
        <div>
          <div className={`text-xs font-semibold uppercase tracking-wider ${accent ? 'text-slate-300' : 'text-slate-500'}`}>{label}</div>
          <div className={`mt-2 font-display text-4xl font-extrabold ${accent ? 'text-white' : 'text-navy-800'}`}>{value}</div>
          {hint && <div className={`mt-1 text-xs ${accent ? 'text-slate-300' : 'text-slate-500'}`}>{hint}</div>}
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent ? 'bg-brand-yellow text-navy-900' : 'bg-navy-800 text-brand-yellow'}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
