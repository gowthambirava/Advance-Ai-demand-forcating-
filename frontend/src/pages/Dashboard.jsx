import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { Activity, BarChart3, Database, LineChart as LineIcon, RefreshCw, Sparkles } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/analytics').then((r) => setData(r.data)).finally(() => setLoading(false));
  }, []);

  const monthly = data?.monthly_sales || [];
  const trend = data?.forecast_trend || [];
  const targetColumn = data?.target_column || 'sales';

  const pieData = useMemo(() => ([
    { name: 'Datasets', value: Number(data?.datasets_count || 0) },
    { name: 'Forecasts', value: Number(data?.forecasts_count || 0) },
    { name: 'Accuracy', value: Math.max(Number(data?.forecast_accuracy || 0), 1) },
  ]), [data]);

  const performanceData = useMemo(() => {
    const accuracy = Number(data?.forecast_accuracy || 0);
    return [
      { label: 'Accuracy', value: accuracy },
      { label: 'Error Gap', value: Math.max(100 - accuracy, 0) },
    ];
  }, [data]);

  return (
    <Layout>
      <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <Sparkles size={16} /> Real-time business intelligence
          </div>
          <h1 className="text-4xl font-black tracking-tight md:text-5xl">Analytics Dashboard</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Monitor total sales, uploaded datasets, forecast runs and model accuracy with rich visual analytics.</p>
        </div>
        <div className="glass flex items-center gap-3 rounded-3xl px-5 py-4">
          <Activity className="text-emerald-300" />
          <div>
            <p className="text-sm font-bold">System status</p>
            <p className="text-xs text-slate-400">{loading ? 'Loading analytics...' : 'Dashboard data synced'}</p>
          </div>
        </div>
      </div>

      <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Sales" value={data?.total_sales || 0} icon="💰" helper="Cleaned sales records" color="from-cyan-300 to-blue-500" />
        <StatCard title="Accuracy" value={`${data?.forecast_accuracy || 0}%`} icon="🎯" helper="Latest model score" color="from-pink-400 to-rose-500" />
        <StatCard title="Datasets" value={data?.datasets_count || 0} icon="📁" helper="Uploaded files" color="from-emerald-300 to-teal-500" />
        <StatCard title="Forecasts" value={data?.forecasts_count || 0} icon="🤖" helper="Prediction batches" color="from-amber-300 to-orange-500" />
      </div>

      <div className="mb-8 grid gap-6 xl:grid-cols-[1.35fr_.65fr]">
        <section className="chart-card p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black">Monthly Sales Performance</h2>
              <p className="text-sm text-slate-400">Sales volume grouped by month</p>
            </div>
            <BarChart3 className="text-cyan-300" />
          </div>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={monthly}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity={0.75} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.10)" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey={targetColumn} fill="url(#salesGradient)" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className="chart-card p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black">Data Mix</h2>
              <p className="text-sm text-slate-400">Datasets, forecasts and accuracy</p>
            </div>
            <Database className="text-fuchsia-300" />
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} innerRadius={70} outerRadius={108} paddingAngle={5} dataKey="value">
                {pieData.map((entry, index) => <Cell key={entry.name} fill={['#22d3ee', '#a855f7', '#fb7185'][index]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-300">
            {pieData.map((item) => <div key={item.name} className="rounded-2xl bg-white/10 p-3"><p className="font-bold text-white">{item.value}</p><p>{item.name}</p></div>)}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="chart-card p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black">Forecast Trend</h2>
              <p className="text-sm text-slate-400">Predicted demand over future dates</p>
            </div>
            <LineIcon className="text-emerald-300" />
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f0abfc" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.10)" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="predicted_demand" stroke="#f0abfc" strokeWidth={3} fill="url(#forecastGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section className="chart-card p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black">Model Performance</h2>
              <p className="text-sm text-slate-400">Accuracy compared with remaining error gap</p>
            </div>
            <RefreshCw className="text-amber-300" />
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.10)" />
              <XAxis dataKey="label" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={4} dot={{ r: 8, fill: '#fb7185', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </section>
      </div>
    </Layout>
  );
}
