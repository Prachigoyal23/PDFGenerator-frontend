import React from 'react';
import { LayoutTemplate, FileSpreadsheet, DownloadCloud, Check } from 'lucide-react';

export default function StepWizard({ currentStep, setStep, isExcelLoaded }) {
  const steps = [
    { id: 1, title: 'Report format', desc: 'Choose a template', icon: LayoutTemplate },
    { id: 2, title: 'Import Excel', desc: 'Upload .xlsx / .csv', icon: FileSpreadsheet },
    { id: 3, title: 'Generate', desc: 'Preview & download', icon: DownloadCloud, disabled: !isExcelLoaded },
  ];

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6">
      <nav aria-label="Progress" className="card p-2 sm:p-3">
        <ol className="flex items-stretch gap-1 sm:gap-2">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const done = currentStep > step.id;
            const current = currentStep === step.id;
            return (
              <li key={step.id} className="flex-1 flex items-center gap-1 sm:gap-2 min-w-0">
                <button
                  disabled={step.disabled}
                  onClick={() => setStep(step.id)}
                  className={`flex-1 min-w-0 flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                    current
                      ? 'bg-indigo-50 ring-1 ring-indigo-200'
                      : step.disabled
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition ${
                      current
                        ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-glow'
                        : done
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" strokeWidth={3} /> : <Icon className="w-4 h-4" />}
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-[10px] font-bold uppercase tracking-widest ${current ? 'text-indigo-600' : 'text-slate-400'}`}>
                      Step {step.id}
                    </span>
                    <span className={`block text-sm font-semibold truncate ${current ? 'text-slate-900' : 'text-slate-700'}`}>{step.title}</span>
                    <span className="hidden md:block text-[11px] text-slate-500 truncate">{step.desc}</span>
                  </span>
                </button>
                {i < steps.length - 1 && <span className={`hidden sm:block w-6 h-px ${done ? 'bg-emerald-300' : 'bg-slate-200'}`} />}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
