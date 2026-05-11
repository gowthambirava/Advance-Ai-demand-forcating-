import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BarChart3, BrainCircuit, FileDown, LineChart, LogOut, Menu, UploadCloud, UserCircle } from 'lucide-react';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const nav = [
    ['/dashboard', BarChart3, 'Dashboard'],
    ['/upload', UploadCloud, 'Upload'],
    ['/forecast', LineChart, 'Forecast'],
    ['/reports', FileDown, 'Reports'],
  ];

  return (
    <div className="app-bg min-h-screen text-white">
      <aside className="fixed left-0 top-0 z-20 hidden h-full w-72 p-4 lg:block">
        <div className="glass flex h-full flex-col rounded-[2rem] p-5">
          <Link to="/dashboard" className="flex items-center gap-3 text-2xl font-black">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-fuchsia-400 text-slate-950"><BrainCircuit /></span>
            AI Forecast
          </Link>
          <p className="mt-3 text-sm leading-6 text-slate-300">Demand prediction, dataset processing and analytics reporting.</p>

          <div className="mt-8 space-y-2">
            {nav.map(([to, Icon, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 transition ${isActive ? 'bg-cyan-300 font-black text-slate-950 shadow-glow' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                <Icon size={20} /> {label}
              </NavLink>
            ))}
          </div>

          <div className="mt-auto rounded-3xl border border-white/10 bg-white/10 p-4">
            <div className="mb-4 flex items-center gap-3">
              <UserCircle className="text-cyan-200" />
              <div>
                <p className="font-bold">{user?.name || 'User'}</p>
                <p className="text-xs text-slate-400">Active session</p>
              </div>
            </div>
            <button onClick={() => { logout(); navigate('/login'); }} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-500 py-3 font-bold transition hover:bg-rose-400">
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2 font-black"><BrainCircuit className="text-cyan-300" /> AI Forecast</Link>
          <Menu />
        </div>
        <div className="mt-3 flex gap-2 overflow-auto pb-1">
          {nav.map(([to, Icon, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-cyan-300 font-bold text-slate-950' : 'bg-white/10 text-slate-200'}`}>
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </div>
      </header>

      <main className="min-h-screen p-4 md:p-8 lg:ml-72">{children}</main>
    </div>
  );
}
