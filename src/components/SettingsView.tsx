import React, { useState } from 'react';
import { exportDatabaseBackup, restoreDatabaseBackup } from '../services/api';
import { Settings, Download, Upload, ShieldCheck, Database, CheckCircle2, AlertCircle } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleBackup = async () => {
    setIsProcessing(true);
    try {
      const data = await exportDatabaseBackup();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Backup_Database_SIA_Zakat_PSAK409_${new Date().toISOString().substring(0, 10)}.json`;
      a.click();
      setStatusMessage('File backup database JSON berhasil diunduh!');
    } catch (err: any) {
      setStatusMessage('Gagal melakukan backup: ' + err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        const res = await restoreDatabaseBackup(json);
        setStatusMessage(res.message || 'Database berhasil dipulihkan!');
      } catch (err: any) {
        setStatusMessage('File tidak valid: ' + err.message);
      } finally {
        setIsProcessing(false);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Pengaturan Sistem & Pemeliharaan Database</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Manajemen backup, restore, hak akses role, dan keamanan enkripsi</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Backup & Restore Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center space-x-2 border-b pb-3 dark:border-slate-800">
            <Database className="h-5 w-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Backup & Restore Database</h3>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            Ekspor seluruh transaksi, jurnal, COA, master data muzaki, dan mustahik ke file JSON terenkripsi untuk pengamanan cadangan berkala.
          </p>

          {statusMessage && (
            <div className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              {statusMessage}
            </div>
          )}

          <div className="space-y-3 pt-2">
            <button
              onClick={handleBackup}
              disabled={isProcessing}
              className="flex w-full items-center justify-center space-x-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 transition"
            >
              <Download className="h-4 w-4" />
              <span>{isProcessing ? 'Memproses...' : 'Unduh Backup Database (JSON)'}</span>
            </button>

            <label className="flex w-full items-center justify-center space-x-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer transition">
              <Upload className="h-4 w-4 text-cyan-600" />
              <span>Restore Database dari File JSON</span>
              <input type="file" accept=".json" onChange={handleRestore} className="hidden" />
            </label>
          </div>
        </div>

        {/* Matrix Role Permissions Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center space-x-2 border-b pb-3 dark:border-slate-800">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Matriks Hak Akses User Role</h3>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase font-semibold">
                <tr>
                  <th className="p-2">Role</th>
                  <th className="p-2 text-center">Input Transaksi</th>
                  <th className="p-2 text-center">Approval</th>
                  <th className="p-2 text-center">Audit Trail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-2 font-bold text-slate-900 dark:text-white">Super Admin</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-slate-900 dark:text-white">Staf Admin</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                  <td className="p-2 text-center text-rose-500">✕</td>
                  <td className="p-2 text-center text-rose-500">✕</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-slate-900 dark:text-white">Keuangan</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-slate-900 dark:text-white">Auditor PSAK</td>
                  <td className="p-2 text-center text-rose-500">✕ (Read Only)</td>
                  <td className="p-2 text-center text-rose-500">✕</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-slate-900 dark:text-white">Pimpinan</td>
                  <td className="p-2 text-center text-rose-500">✕</td>
                  <td className="p-2 text-center text-emerald-600">✓ (Final)</td>
                  <td className="p-2 text-center text-emerald-600">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
