import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, LockKeyhole, Mail, Sparkles, TrendingUp } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const body = new URLSearchParams();
      body.append('username', email);
      body.append('password', password);
      const { data } = await api.post('/auth/login', body);
      login(data.access_token, data.user);
      nav('/dashboard');
    } catch {
      setErr('Invalid login details');
    }
  };

  return (
    <div className="auth-bg min-h-screen flex items-center justify-center p-5 overflow-hidden relative">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="relative w-full max-w-5xl grid lg:grid-cols-[1.1fr_.9fr] gap-6 items-center">
        <section className="hidden lg:block text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 mb-6">
            <Sparkles size={16} /> AI demand forecasting platform
          </div>
          <h1 className="text-6xl font-black leading-tight tracking-tight">Predict demand with smart sales analytics.</h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">Upload datasets, train forecasting models, monitor accuracy, and convert raw sales records into clear business decisions.</p>
          <div className="mt-8 grid grid-cols-3 gap-4 max-w-xl">
            {['Live KPIs', 'CSV Upload', 'AI Forecast'].map((item) => (
              <div key={item} className="glass rounded-2xl p-4 text-center">
                <TrendingUp className="mx-auto mb-2 text-cyan-300" size={22} />
                <p className="text-sm font-bold">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <form onSubmit={submit} className="glass w-full max-w-md mx-auto rounded-[2rem] p-7 md:p-8 shadow-glow">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-300 to-fuchsia-400 text-slate-950 shadow-glow">
              <BrainCircuit size={34} />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white">Welcome Back</h2>
            <p className="mt-2 text-sm text-slate-300">Login to AI Demand Forecasting</p>
          </div>

          {err && <p className="mb-4 rounded-2xl bg-rose-500/85 p-3 text-sm font-semibold text-white">{err}</p>}

          <label className="mb-3 block">
            <span className="mb-2 block text-sm font-semibold text-slate-200">Email address</span>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="input-field pl-12" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </label>

          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-semibold text-slate-200">Password</span>
            <div className="relative">
              <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="input-field pl-12" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </label>

          <button className="w-full rounded-2xl bg-gradient-to-r from-cyan-300 via-sky-400 to-fuchsia-400 py-3.5 font-black text-slate-950 shadow-glow transition hover:scale-[1.01]">
            Login
          </button>
          <p className="mt-5 text-center text-sm text-slate-300">New user? <Link className="font-bold text-cyan-200 underline" to="/register">Create account</Link></p>
        </form>
      </div>
    </div>
  );
}
