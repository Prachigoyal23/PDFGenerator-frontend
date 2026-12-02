import React, { useEffect, useRef, useState } from 'react';
import { FileText, RefreshCw, Archive, Sparkles, FileCode, CheckCircle2, Eye, EyeOff } from 'lucide-react';

export default function PdfLivePreview({
  previewHtml,
  isLoadingPreview,
  activeRecord,
  totalRecordsCount,
  onDownloadSingleDocx,
  onDownloadSinglePdf,
  onDownloadBatchDocxZip,
  onDownloadBatchPdfZip,
  isDownloadingSingleDocx,
  isDownloadingSinglePdf,
  isDownloadingBatchDocx,
  isDownloadingBatchPdf,
  showHighlights = false,
  onToggleHighlights,
  templateName,
}) {
  const boxRef = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useEffect(() => {
    if (!boxRef.current) return undefined;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);
  const PAGE_W = 840;
  const scale = box.w ? Math.min(1, box.w / PAGE_W) : 1;
  return (
    <div className="card overflow-hidden flex flex-col h-full space-y-4 p-5 fade-up">
      {/* Top Banner & Action Buttons */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-4">
        <div>
          <span className="eyebrow">Step 3</span>
          <h3 className="font-extrabold text-slate-900 text-xl tracking-tight mt-0.5">Preview &amp; download</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Format: <strong className="text-slate-800">{templateName}</strong> • Previewing for:{' '}
            <strong className="text-indigo-600">{activeRecord?.name || activeRecord?.owner_name || 'Selected Record'}</strong>
          </p>
        </div>

        {/* Action Controls & Format Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Highlight Toggle Button */}
          {onToggleHighlights && (
            <button
              type="button"
              onClick={onToggleHighlights}
              className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                showHighlights
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
              title={showHighlights ? 'Click to preview clean document without yellow highlights' : 'Click to show dynamic yellow highlight guide'}
            >
              {showHighlights ? <Eye className="w-3.5 h-3.5 text-amber-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-500" />}
              <span>{showHighlights ? 'Highlights: Visible' : 'Highlights: Clean (Off)'}</span>
            </button>
          )}

          {/* PRIMARY: Download Single Word File (.docx) */}
          <button
            onClick={onDownloadSingleDocx}
            disabled={isDownloadingSingleDocx || !activeRecord}
            className="btn-primary !py-2 !px-4 text-xs"
            title="Download editable Microsoft Word document without yellow highlights"
          >
            {isDownloadingSingleDocx ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileText className="w-3.5 h-3.5" />
            )}
            <span>Download Word (.docx)</span>
          </button>

          {/* PRIMARY BATCH: Generate All Word Docs in ZIP */}
          <button
            onClick={onDownloadBatchDocxZip}
            disabled={isDownloadingBatchDocx || totalRecordsCount === 0}
            className="btn !py-2 !px-4 text-xs text-white bg-slate-900 hover:bg-slate-700"
            title="Generate and download all Word documents in a ZIP file"
          >
            {isDownloadingBatchDocx ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Generating {totalRecordsCount} Word Docs...</span>
              </>
            ) : (
              <>
                <Archive className="w-3.5 h-3.5" />
                <span>All Word Docs ({totalRecordsCount} ZIP)</span>
              </>
            )}
          </button>

          {/* SECONDARY: Download PDF Option */}
          {onDownloadSinglePdf && (
            <button
              onClick={onDownloadSinglePdf}
              disabled={isDownloadingSinglePdf || !activeRecord}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition disabled:opacity-50"
              title="Download standard PDF"
            >
              {isDownloadingSinglePdf ? (
                <RefreshCw className="w-3 h-3 animate-spin" />
              ) : (
                <span className="font-bold text-[10px] text-rose-600 border border-rose-300 rounded px-1">PDF</span>
              )}
              <span>PDF</span>
            </button>
          )}

          {/* SECONDARY BATCH: PDF ZIP Option */}
          {onDownloadBatchPdfZip && (
            <button
              onClick={onDownloadBatchPdfZip}
              disabled={isDownloadingBatchPdf || totalRecordsCount === 0}
              className="inline-flex items-center space-x-1 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition disabled:opacity-50"
              title="Download all as PDF ZIP"
            >
              {isDownloadingBatchPdf ? (
                <RefreshCw className="w-3 h-3 animate-spin" />
              ) : (
                <span className="font-bold text-[10px] text-rose-600 border border-rose-300 rounded px-1">PDF</span>
              )}
              <span>ZIP</span>
            </button>
          )}
        </div>
      </div>

      {/* Selected User Details Bar */}
      {activeRecord && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-3 bg-gradient-to-r from-slate-50 to-indigo-50/40 rounded-xl border border-slate-200/80 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Owner / Name</span>
            <span className="font-semibold text-slate-800 truncate block">
              {activeRecord.name || activeRecord.owner_name || activeRecord['Owner Name'] || '-'}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Report / Ref</span>
            <span className="font-mono text-slate-700 truncate block">
              {activeRecord.report_no || activeRecord['Report No'] || activeRecord.invoice_no || '-'}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Date</span>
            <span className="text-slate-700 truncate block">
              {activeRecord.date || activeRecord['Date'] || '-'}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Market Value</span>
            <span className="font-bold text-emerald-600 truncate block">
              {activeRecord.market_value || activeRecord['Market Value'] || activeRecord.amount || '-'}
            </span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Property / Address</span>
            <span className="text-slate-600 truncate block" title={activeRecord.address || activeRecord['Address']}>
              {activeRecord.address || activeRecord['Address'] || '-'}
            </span>
          </div>
        </div>
      )}

      {/* Live Preview Container */}
      <div className="relative flex-1 h-[78vh] min-h-[520px] rounded-xl border border-slate-200 bg-slate-200/60 overflow-hidden shadow-inner">
        {isLoadingPreview && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-xs flex items-center justify-center z-10">
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl shadow-md border border-slate-200 text-xs font-semibold text-slate-700">
              <RefreshCw className="w-4 h-4 animate-spin text-indigo-600" />
              <span>Rendering Document Preview...</span>
            </div>
          </div>
        )}

        <div ref={boxRef} className="absolute inset-0">
        {previewHtml ? (
          <iframe
            title="Generated Document Preview"
            srcDoc={previewHtml}
            style={{
              width: PAGE_W,
              height: box.h / scale,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              marginLeft: Math.max(0, (box.w - PAGE_W * scale) / 2),
            }}
            className="bg-white border-0 block"
          />
        ) : (
          <div className="text-center p-8 text-slate-400 text-xs">
            <FileText className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p>Select a record or template to preview document.</p>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
