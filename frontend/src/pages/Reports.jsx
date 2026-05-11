import { useEffect, useState } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Download, FileText } from 'lucide-react';

export default function Reports() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/forecast/history').then((r) => setRows(r.data)); }, []);
  const download = (id, fmt) => { window.open(`http://127.0.0.1:8000/api/reports/${id}/download?format=${fmt}`, '_blank'); };

  return (
    <Layout>
      <div className="mb-7">
        <h1 className="text-4xl font-black md:text-5xl">Reports</h1>
        <p className="mt-3 text-slate-300">Download forecast reports as Excel or PDF for submission and analysis.</p>
      </div>

      <div className="chart-card overflow-auto p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-300 text-slate-950"><FileText /></div>
          <div>
            <h2 className="text-xl font-black">Forecast History</h2>
            <p className="text-sm text-slate-400">All generated prediction reports.</p>
          </div>
        </div>
        <table className="w-full min-w-[720px] text-sm">
          <thead><tr className="bg-white/10 text-left"><th className="rounded-l-2xl p-3">ID</th><th>Dataset</th><th>Accuracy</th><th>Periods</th><th className="rounded-r-2xl">Download</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.id} className="border-b border-white/10 hover:bg-white/5"><td className="p-3 font-bold">#{r.id}</td><td>{r.dataset_id}</td><td>{r.accuracy}%</td><td>{r.periods}</td><td><button onClick={() => download(r.id, 'excel')} className="mr-2 inline-flex items-center gap-2 rounded-xl bg-emerald-300 px-4 py-2 font-bold text-slate-950"><Download size={15} /> Excel</button><button onClick={() => download(r.id, 'pdf')} className="inline-flex items-center gap-2 rounded-xl bg-rose-300 px-4 py-2 font-bold text-slate-950"><Download size={15} /> PDF</button></td></tr>)}</tbody>
        </table>
      </div>
    </Layout>
  );
}
