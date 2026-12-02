import React from 'react';
import { Eye, CheckCircle2, Code, FileText } from 'lucide-react';

export default function TemplateSelector({
  templates,
  selectedTemplate,
  onSelectTemplate,
  onOpenCustomEditor,
  onPreviewSample,
}) {
  return (
    <div className="space-y-6 fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Step 1</span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">Choose your report format</h2>
          <p className="text-sm text-slate-500 mt-1.5 max-w-2xl">
            Pick a layout. Every highlighted field in the format is filled automatically from the matching Excel column
            — no manual mapping needed.
          </p>
        </div>
        <button onClick={onOpenCustomEditor} className="btn-ghost shrink-0">
          <Code className="w-4 h-4" />
          HTML / CSS editor
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {templates.map((tpl) => {
          const isSelected = selectedTemplate?.id === tpl.id;
          const fieldCount = tpl.fields?.length || 0;
          return (
            <div
              key={tpl.id}
              onClick={() => onSelectTemplate(tpl)}
              className={`group relative card cursor-pointer overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                isSelected ? 'ring-2 ring-indigo-500 border-transparent' : 'hover:border-slate-300'
              }`}
            >
              <div className={`h-1.5 ${isSelected ? 'bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500' : 'bg-slate-100 group-hover:bg-indigo-200'} transition`} />
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${isSelected ? 'bg-indigo-600 text-white shadow-glow' : 'bg-indigo-50 text-indigo-600'}`}>
                    <FileText className="w-5 h-5" />
                  </div>
                  {isSelected ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Selected
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {tpl.pageSize || 'A4'} · {tpl.orientation || 'portrait'}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-bold text-slate-900 text-base leading-snug">{tpl.name}</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-2">{tpl.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(tpl.fields || []).slice(0, 4).map((f) => (
                    <span key={f} className="text-[10.5px] font-mono bg-amber-50 text-amber-800 border border-amber-100 px-1.5 py-0.5 rounded">
                      {f}
                    </span>
                  ))}
                  {fieldCount > 4 && (
                    <span className="text-[11px] font-semibold text-slate-400 self-center">+{fieldCount - 4} more fields</span>
                  )}
                </div>
              </div>

              <div className="px-5 py-3 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onPreviewSample(tpl); }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
                >
                  <Eye className="w-3.5 h-3.5" /> Preview with sample data
                </button>
                <span className="text-xs font-medium text-slate-400">{fieldCount} fields</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
