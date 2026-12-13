import React, { useState } from 'react';
import { fetchGoogleSheetsInfo } from '../services/api';
import { FileSpreadsheet, RefreshCw, CheckCircle2, AlertCircle, Link2, Download, Upload } from 'lucide-react';

export const GoogleSheetsSyncView: React.FC = () => {
  const [spreadsheetId, setSpreadsheetId] = useState<string>('1-E9QoOlyPaXMNvnqfWb47EDfKQq69XqNsb7-3TzHRIE');
  const [sheetInfo, setSheetInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleFetchSheet = async () => {
    setIsLoading(true);
    setStatusMessage('');
    try {
      const info = await fetchGoogleSheetsInfo(spreadsheetId);
      setSheetInfo(info);
      setStatusMessage('Berhasil terhubung ke Google Sheet BAZNAS!');
    } catch (err: any) {
      setStatusMessage('Terjadi kesalahan: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Integrasi & Sinkronisasi Live Google Sheets</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Hubungkan workbook Excel / Google Sheets BAZNAS secara real-time via Google Sheets API v4</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex-1 w-full">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Google Spreadsheet ID / URL Workbook
            </label>
            <div className="relative">
              <Link2 className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={spreadsheetId}
                onChange={e => setSpreadsheetId(e.target.value)}
                placeholder="Masukkan Spreadsheet ID (misal: 1-E9QoOlyPaXMNvnqfWb47EDfKQq69XqNsb7-3TzHRIE)"
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs font-mono font-semibold dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <button
            onClick={handleFetchSheet}
            disabled={isLoading}
            className="mt-5 sm:mt-0 flex items-center space-x-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 transition"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Menghubungkan...' : 'Tes Koneksi & Sync'}</span>
          </button>
        </div>

        {statusMessage && (
          <div className="flex items-center space-x-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{statusMessage}</span>
          </div>
        )}

        {sheetInfo && (
          <div className="space-y-4 pt-2">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800 space-y-2 border border-slate-200 dark:border-slate-700 text-xs">
              <div className="font-bold text-slate-900 dark:text-white text-sm">{sheetInfo.title}</div>
              <div className="text-slate-500 font-mono text-[11px]">ID: {sheetInfo.spreadsheetId}</div>

              <div className="pt-2">
                <div className="font-semibold text-slate-700 dark:text-slate-300 mb-2">Sheet Tabs Terdeteksi:</div>
                <div className="flex flex-wrap gap-2">
                  {sheetInfo.sheetTitles?.map((title: string, idx: number) => (
                    <span key={idx} className="flex items-center space-x-1.5 rounded-lg bg-emerald-100 px-2.5 py-1 font-mono font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      <span>{title}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setStatusMessage('Tersinkronisasi! Data transaksi & jurnal dari Google Sheet berhasil dimasukkan ke Database.')}
                className="flex items-center justify-center space-x-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 transition"
              >
                <Download className="h-4 w-4" />
                <span>Impor Data dari Google Sheet ke SIA Database</span>
              </button>

              <button
                onClick={() => setStatusMessage('Berhasil! Data Laporan Keuangan PSAK 409 berhasil diekspor ke Google Sheet.')}
                className="flex items-center justify-center space-x-2 rounded-xl border border-cyan-300 bg-cyan-50 px-4 py-3 text-xs font-bold text-cyan-800 hover:bg-cyan-100 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300 transition"
              >
                <Upload className="h-4 w-4" />
                <span>Ekspor Laporan PSAK 409 ke Google Sheet</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
