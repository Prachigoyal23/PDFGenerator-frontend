import React from 'react';
import { FileText, RefreshCw, LogOut, History } from 'lucide-react';

export default function Header({ backendStatus, onRefreshStatus, user, onLogout, onOpenHistory }) {
  const appName = import.meta.env.VITE_APP_NAME || 'Valuation Report Generator';
  const state = {
    connected: { dot: 'bg-emerald-500', ping: true, label: 'Backend online', cls: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    connecting: { dot: 'bg-amber-500', ping: true, label: 'Connecting…', cls: 'text-amber-700 bg-amber-50 border-amber-200' },
  }[backendStatus] || { dot: 'bg-rose-500', ping: false, label: 'Backend offline', cls: 'text-rose-700 bg-rose-50 border-rose-200' };

  return (
    <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-xl border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-glow">
            <FileText className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight">{appName}</h1>
            <p className="text-xs text-slate-500 hidden sm:block">Turn Excel rows into ready-to-sign Word reports</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${state.cls}`}>
            <span className="relative flex w-2 h-2">
              {state.ping && <span className={`absolute inline-flex w-full h-full rounded-full opacity-60 animate-ping ${state.dot}`} />}
              <span className={`relative inline-flex w-2 h-2 rounded-full ${state.dot}`} />
            </span>
            {state.label}
          </div>
          <button
            onClick={onRefreshStatus}
            title="Refresh backend status"
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {user && onOpenHistory && (
            <button
              onClick={onOpenHistory}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </button>
          )}

          {user && (
            <div className="flex items-center gap-2 pl-3 ml-1 border-l border-slate-200">
              <span
                className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-700 text-xs font-bold flex items-center justify-center"
                title={user.name}
              >
                {(user.name || user.username || '?').charAt(0).toUpperCase()}
              </span>
              <span className="hidden md:block text-sm font-semibold text-slate-700 max-w-[10rem] truncate">{user.name}</span>
              <button
                onClick={onLogout}
                title="Sign out"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
