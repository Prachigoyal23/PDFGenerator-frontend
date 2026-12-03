import React, { useRef, useState } from 'react';
import { UploadCloud, FileSpreadsheet, Download, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { formatBytes } from '../utils/helpers';
import { downloadSampleExcelBlob } from '../api/api';
import { triggerBlobDownload } from '../utils/helpers';

export default function ExcelUploader({
  onFileUpload,
  uploadedFile,
  parsedData,
  isLoading,
  onReset,
  selectedTemplate = null,
}) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    setErrorMsg('');
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      validateAndProcess(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    setErrorMsg('');
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcess(e.target.files[0]);
    }
  };

  const validateAndProcess = (file) => {
    const validExtensions = ['.xlsx', '.xls', '.csv'];
    const hasValidExt = validExtensions.some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );

    if (!hasValidExt) {
      setErrorMsg('Please upload a valid Excel spreadsheet (.xlsx, .xls) or .csv file.');
      return;
    }

    onFileUpload(file);
  };

  const templateId = selectedTemplate?.id || 'valuation-report';
  const handleSampleDownload = async () => {
    try {
      const res = await downloadSampleExcelBlob(templateId);
      triggerBlobDownload(res.data, sampleFileName);
    } catch (_) {
      setErrorMsg('Could not download the sample file. Please try again.');
    }
  };
  const sampleFileName = templateId === 'valuation-report'
    ? 'Valuation_Report_Dynamic_Data_Sample.xlsx'
    : 'Dynamic_PDF_Users_Sample.xlsx';

  return (
    <div className="space-y-6 fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Step 2</span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">Import your Excel sheet</h2>
          <p className="text-sm text-slate-500 mt-1.5 max-w-2xl">
            Each row becomes one Word report. Columns are matched to the report fields automatically.
          </p>
        </div>
        <button type="button" onClick={handleSampleDownload} className="btn-ghost shrink-0 text-emerald-700 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300">
          <Download className="w-4 h-4" />
          Download sample Excel
        </button>
      </div>

      {!uploadedFile ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleFileDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`rounded-3xl border-2 border-dashed p-12 sm:p-16 text-center cursor-pointer transition-all flex flex-col items-center ${
            isDragOver
              ? 'border-indigo-500 bg-indigo-50/70 scale-[1.01]'
              : 'border-slate-300 bg-white/70 hover:border-indigo-400 hover:bg-white'
          }`}
        >
          <input ref={fileInputRef} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleFileSelect} />
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-600 flex items-center justify-center mb-5">
            {isLoading ? <RefreshCw className="w-9 h-9 animate-spin" /> : <UploadCloud className="w-9 h-9" />}
          </div>
          <div className="text-lg font-bold text-slate-900">
            {isLoading ? 'Reading your spreadsheet…' : 'Drag & drop your Excel file here'}
          </div>
          <p className="text-sm text-slate-500 mt-1.5">
            or <span className="text-indigo-600 font-semibold">browse from your computer</span> · .xlsx, .xls, .csv
          </p>
        </div>
      ) : (
        <div className="card p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-7 h-7" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900 truncate">{uploadedFile.name}</h4>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> Ready
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600">{formatBytes(uploadedFile.size)}</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600">Sheet: {parsedData?.sheetName || 'Sheet1'}</span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold">{parsedData?.totalRows || 0} records</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <input ref={fileInputRef} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleFileSelect} />
              <button onClick={() => fileInputRef.current?.click()} className="btn-ghost !py-2 !px-3.5 text-xs">Change file</button>
              <button onClick={onReset} className="btn !py-2 !px-3.5 text-xs text-rose-600 hover:bg-rose-50">Remove</button>
            </div>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2 text-rose-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
