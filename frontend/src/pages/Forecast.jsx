import { useEffect, useState } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { BrainCircuit, WandSparkles } from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function Forecast() {
  const [datasets, setDatasets] = useState([]);
  const [cols, setCols] = useState([]);
  const [form, setForm] = useState({ dataset_id: '', date_column: '', target_column: '', product_column: '', periods: 30 });
  const [forecast, setForecast] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => { api.get('/datasets').then((r) => setDatasets(r.data)); }, []);

  const choose = async (id) => {
    setForm({ ...form, dataset_id: id });
    const { data } = await api.get(`/datasets/${id}/preview`);
    setCols(data.columns);
  };

  const predict = async () => {
    setMsg('Training model and predicting future demand...');
    try {
      const { data } = await api.post('/forecast/predict', { ...form, dataset_id: Number(form.dataset_id), periods: Number(form.periods) });
      setForecast(data);
      setMsg('Forecast generated successfully.');
    } catch (e) {
      setMsg(e.response?.data?.detail || 'Prediction failed');
    }
  };

  return (
    <Layout>
      <div className="mb-7">
        <h1 className="text-4xl font-black md:text-5xl">AI Forecasting</h1>
        <p className="mt-3 text-slate-300">Train the model and generate future demand predictions from your uploaded sales dataset.</p>
      </div>

      <div className="chart-card mb-6 p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-fuchsia-300 text-slate-950"><BrainCircuit /></div>
          <div>
            <h2 className="text-xl font-black">Prediction Settings</h2>
            <p className="text-sm text-slate-400">Select dataset columns before training.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <select className="input-field" value={form.dataset_id} onChange={(e) => choose(e.target.value)}>
            <option value="">Select Dataset</option>
            {datasets.map((d) => <option key={d.id} value={d.id}>{d.filename}</option>)}
          </select>
          {['date_column', 'target_column', 'product_column'].map((x) => (
            <select key={x} className="input-field" value={form[x]} onChange={(e) => setForm({ ...form, [x]: e.target.value })}>
              <option value="">{x.replace('_', ' ')}</option>
              {cols.map((c) => <option key={c}>{c}</option>)}
            </select>
          ))}
          <input className="input-field" type="number" value={form.periods} onChange={(e) => setForm({ ...form, periods: e.target.value })} placeholder="Periods" />
        </div>

        <button onClick={predict} className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-300 to-cyan-300 px-8 py-3.5 font-black text-slate-950 shadow-glow hover:scale-[1.01]">
          <WandSparkles size={18} /> Train Model & Predict
        </button>
        {msg && <p className="mt-4 rounded-2xl bg-white/10 p-3 text-sm text-yellow-100">{msg}</p>}
      </div>

      {forecast && (
        <div className="chart-card p-6">
          <h2 className="mb-2 text-2xl font-black">Forecast Result</h2>
          <p className="mb-5 text-slate-300">Accuracy: <span className="font-black text-cyan-200">{forecast.accuracy}%</span></p>
          <ResponsiveContainer width="100%" height={380}>
            <LineChart data={forecast.predictions}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.10)" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="predicted_demand" stroke="#22d3ee" strokeWidth={4} dot={{ r: 5, fill: '#f0abfc' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Layout>
  );
}
