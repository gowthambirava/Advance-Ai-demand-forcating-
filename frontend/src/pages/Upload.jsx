import { useState } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { FileSpreadsheet, UploadCloud } from 'lucide-react';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [msg, setMsg] = useState('');

  const upload = async () => {
    if (!file) return setMsg('Please choose a CSV or Excel file first.');
    setMsg('Uploading and cleaning dataset...');
    const fd = new FormData();
    fd.append('file', file);
    try {
      const { data } = await api.post('/datasets/upload', fd);
      setResult(data);
      setMsg('Upload successful. Preview is ready.');
    } catch (e) {
      setMsg(e.response?.data?.detail || 'Upload failed');
    }
  };

  return (
    <Layout>
      <div className="mb-7">
        <h1 className="text-4xl font-black md:text-5xl">Dataset Upload</h1>
        <p className="mt-3 text-slate-300">Upload CSV or Excel files. The system cleans missing values and duplicate records automatically.</p>
      </div>

      <div className="chart-card mb-6 grid gap-5 p-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-3xl bg-cyan-300 text-slate-950"><FileSpreadsheet size={30} /></div>
          <div>
            <p className="text-lg font-black">Choose sales dataset</p>
            <p className="text-sm text-slate-400">Supported formats: .csv, .xlsx, .xls</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input type="file" accept=".csv,.xlsx,.xls" onChange={(e) => setFile(e.target.files[0])} className="input-field sm:w-80" />
          <button onClick={upload} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-300 px-6 py-3 font-black text-slate-950 shadow-glow hover:bg-cyan-200"><UploadCloud size={19} /> Upload</button>
        </div>
        {msg && <p className="lg:col-span-2 rounded-2xl bg-white/10 p-3 text-sm text-yellow-100">{msg}</p>}
      </div>

      {result && (
        <div className="chart-card overflow-auto p-6">
          <h2 className="mb-2 text-2xl font-black">Preview: {result.dataset.filename}</h2>
          <p className="mb-4 text-sm text-slate-300">Rows: {result.dataset.rows_count} | Columns: {result.dataset.columns_count}</p>
          <table className="min-w-full overflow-hidden rounded-2xl text-sm">
            <thead><tr>{result.columns.map((c) => <th className="bg-white/15 p-3 text-left" key={c}>{c}</th>)}</tr></thead>
            <tbody>{result.preview.map((r, i) => <tr key={i} className="border-b border-white/10 hover:bg-white/5">{result.columns.map((c) => <td className="p-3 text-slate-200" key={c}>{String(r[c])}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </Layout>
  );
}
