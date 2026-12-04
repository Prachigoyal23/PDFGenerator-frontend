import React, { useEffect, useState } from 'react';
import { X, History, FileText, Archive, Loader2 } from 'lucide-react';
import { fetchHistory } from '../api/api';

const fmtDate = (d) =>
  new Date(d).toLocaleString(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export default function HistoryModal({ onClose }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory(100)
      .then((r) => setItems(r.items || []))
      .catch(() => setError('Could not load history.'));
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}>
      <div className="card w-full max-w-3xl max-h-[85vh] flex flex-col fade-up" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <History className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">Generation history</h3>
              <p className="text-xs text-slate-500">Latest downloads and who made them</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-auto">
          {error && <p className="p-8 text-center text-sm text-rose-600">{error}</p>}
          {!error && items === null && (
            <div className="p-10 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
            </div>
          )}
          {items && items.length === 0 && <p className="p-10 text-center text-sm text-slate-400">Nothing generated yet.</p>}
          {items && items.length > 0 && (
            <table className="w-full text-xs text-left">
              <thead className="sticky top-0 bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">When</th>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Records</th>
                  <th className="py-3 px-4">Report</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((j) => (
                  <tr key={j.jobId} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 whitespace-nowrap text-slate-600">{fmtDate(j.createdAt)}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{j.username}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold ${
                          j.format === 'pdf' ? 'bg-rose-50 text-rose-700' : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        {j.mode === 'batch' ? <Archive className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                        {j.format === 'pdf' ? 'PDF' : 'Word'} · {j.mode === 'batch' ? 'ZIP' : 'single'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-700">{j.totalRecords}</td>
                    <td className="py-3 px-4 text-slate-500 max-w-[14rem] truncate" title={(j.records || []).map((r) => r.name).join(', ')}>
                      {j.mode === 'batch' ? `${(j.records?.[0]?.name || '')}${j.totalRecords > 1 ? ` +${j.totalRecords - 1} more` : ''}` : `${j.records?.[0]?.name || ''} ${j.records?.[0]?.reportNo ? '· ' + j.records[0].reportNo : ''}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
