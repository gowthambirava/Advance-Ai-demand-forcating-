export default function StatCard({ title, value, icon, color = 'from-cyan-300 to-blue-500', helper = 'Live data' }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/15">
      <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${color} opacity-40 blur-xl`} />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-300">{title}</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-white">{value}</h2>
          <p className="mt-2 text-xs text-slate-400">{helper}</p>
        </div>
        <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${color} text-2xl shadow-lg`}>{icon}</div>
      </div>
    </div>
  );
}
