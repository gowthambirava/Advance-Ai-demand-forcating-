import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, LockKeyhole, Mail, UserRound } from 'lucide-react';
import api from '../api/axios';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      nav('/login');
    } catch (ex) {
      setErr(ex.response?.data?.detail || 'Registration failed');
    }
  };

  const fields = [
    ['name', 'Full name', UserRound, 'Enter your name'],
    ['email', 'Email address', Mail, 'you@example.com'],
    ['password', 'Password', LockKeyhole, 'Create password'],
  ];

  return (
    <div className="auth-bg min-h-screen flex items-center justify-center p-5">
      <form onSubmit={submit} className="glass w-full max-w-md rounded-[2rem] p-7 md:p-8 shadow-glow">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-300 to-cyan-400 text-slate-950 shadow-glow">
            <BrainCircuit size={34} />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white">Create Account</h1>
          <p className="mt-2 text-sm text-slate-300">Start forecasting your sales demand</p>
        </div>

        {err && <p className="mb-4 rounded-2xl bg-rose-500/85 p-3 text-sm font-semibold text-white">{err}</p>}

        {fields.map(([key, label, Icon, placeholder]) => (
          <label className="mb-3 block" key={key}>
            <span className="mb-2 block text-sm font-semibold text-slate-200">{label}</span>
            <div className="relative">
              <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="input-field pl-12" type={key === 'password' ? 'password' : key === 'email' ? 'email' : 'text'} placeholder={placeholder} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </div>
          </label>
        ))}

        <button className="mt-2 w-full rounded-2xl bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-400 py-3.5 font-black text-slate-950 shadow-glow transition hover:scale-[1.01]">Register</button>
        <p className="mt-5 text-center text-sm text-slate-300">Already have account? <Link className="font-bold text-cyan-200 underline" to="/login">Login</Link></p>
      </form>
    </div>
  );
}
