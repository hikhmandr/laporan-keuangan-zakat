import React, { useState, useEffect } from 'react';
import { Akun } from '../types';
import { fetchGeneralLedger, fetchTrialBalance } from '../services/api';
import { BookMarked, Scale, Filter, Download, FileSpreadsheet } from 'lucide-react';
import * as XLSX from 'xlsx';

interface LedgerViewProps {
  coas: Akun[];
}

export const LedgerView: React.FC<LedgerViewProps> = ({ coas }) => {
  const [selectedTab, setSelectedTab] = useState<'buku-besar' | 'neraca-saldo'>('buku-besar');
  const [selectedAkunId, setSelectedAkunId] = useState<string>(coas[0]?.id || '121');
  const [ledgerData, setLedgerData] = useState<any>(null);
  const [trialBalanceData, setTrialBalanceData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (selectedTab === 'buku-besar' && selectedAkunId) {
      loadLedger(selectedAkunId);
    } else if (selectedTab === 'neraca-saldo') {
      loadTrialBalance();
    }
  }, [selectedTab, selectedAkunId]);

  const loadLedger = async (id: string) => {
    setIsLoading(true);
    try {
      const res = await fetchGeneralLedger(id);
      setLedgerData(res);
    } finally {
      setIsLoading(false);
    }
  };

  const loadTrialBalance = async () => {
    setIsLoading(true);
    try {
      const data = await fetchTrialBalance();
      setTrialBalanceData(data);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportExcel = () => {
    if (selectedTab === 'buku-besar' && ledgerData) {
      const worksheet = XLSX.utils.json_to_sheet(ledgerData.entries);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'BukuBesar');
      XLSX.writeFile(workbook, `BukuBesar_${ledgerData.akun?.kodeAkun || 'Report'}.xlsx`);
    } else if (selectedTab === 'neraca-saldo') {
      const worksheet = XLSX.utils.json_to_sheet(trialBalanceData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'NeracaSaldo');
      XLSX.writeFile(workbook, 'NeracaSaldo_TrialBalance.xlsx');
    }
  };

  const formatIDR = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      {/* Tab Selector & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">General Ledger & Trial Balance</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Rincian pergerakan mutasi per akun dan Neraca Saldo terkonsolidasi</p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800 text-xs font-semibold">
            <button
              onClick={() => setSelectedTab('buku-besar')}
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
                selectedTab === 'buku-besar'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Buku Besar (General Ledger)</span>
            </button>

            <button
              onClick={() => setSelectedTab('neraca-saldo')}
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
                selectedTab === 'neraca-saldo'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              <span>Neraca Saldo (Trial Balance)</span>
            </button>
          </div>

          <button
            onClick={handleExportExcel}
            className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5 text-emerald-600" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Buku Besar */}
      {selectedTab === 'buku-besar' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Pilih Akun Buku Besar:</label>
              <select
                value={selectedAkunId}
                onChange={e => setSelectedAkunId(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white min-w-[280px]"
              >
                {coas.map(a => (
                  <option key={a.id} value={a.id}>
                    [{a.kodeAkun}] {a.namaAkun} ({a.kelompokDana})
                  </option>
                ))}
              </select>
            </div>

            {ledgerData?.akun && (
              <div className="flex items-center space-x-4 text-xs font-semibold">
                <span className="text-slate-500">Posisi Normal: <strong className="text-slate-800 dark:text-slate-200">{ledgerData.akun.posisiNormal}</strong></span>
                <span className="text-slate-500">Saldo Awal: <strong className="text-emerald-600">{formatIDR(ledgerData.saldoAwal)}</strong></span>
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="py-12 text-center text-xs text-slate-400">Memuat data buku besar...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="px-3 py-2.5">Tanggal</th>
                    <th className="px-3 py-2.5">No Jurnal</th>
                    <th className="px-3 py-2.5">Uraian / Keterangan</th>
                    <th className="px-3 py-2.5 text-right">Debit (Rp)</th>
                    <th className="px-3 py-2.5 text-right">Kredit (Rp)</th>
                    <th className="px-3 py-2.5 text-right">Saldo Running (Rp)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr className="bg-emerald-50/30 dark:bg-emerald-950/20 font-semibold">
                    <td className="px-3 py-2.5" colSpan={3}>SALDO AWAL DANA</td>
                    <td className="px-3 py-2.5 text-right">-</td>
                    <td className="px-3 py-2.5 text-right">-</td>
                    <td className="px-3 py-2.5 text-right text-emerald-600 dark:text-emerald-400 font-bold">
                      {formatIDR(ledgerData?.saldoAwal || 0)}
                    </td>
                  </tr>

                  {ledgerData?.entries?.map((entry: any, idx: number) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="px-3 py-2.5 whitespace-nowrap">{entry.tanggal}</td>
                      <td className="px-3 py-2.5 font-bold text-emerald-600 dark:text-emerald-400">{entry.noJurnal}</td>
                      <td className="px-3 py-2.5">{entry.keterangan}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-emerald-600">{entry.debit > 0 ? formatIDR(entry.debit) : '-'}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-cyan-600">{entry.kredit > 0 ? formatIDR(entry.kredit) : '-'}</td>
                      <td className="px-3 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                        {formatIDR(entry.saldoRunning)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Neraca Saldo */}
      {selectedTab === 'neraca-saldo' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Trial Balance (Neraca Saldo Seluruh Akun)</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-3 py-2.5">Kode Akun</th>
                  <th className="px-3 py-2.5">Nama Akun</th>
                  <th className="px-3 py-2.5">Kelompok Dana</th>
                  <th className="px-3 py-2.5 text-right">Saldo Awal</th>
                  <th className="px-3 py-2.5 text-right">Mutasi Debit</th>
                  <th className="px-3 py-2.5 text-right">Mutasi Kredit</th>
                  <th className="px-3 py-2.5 text-right">Saldo Akhir Debit</th>
                  <th className="px-3 py-2.5 text-right">Saldo Akhir Kredit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {trialBalanceData.map(item => (
                  <tr key={item.kodeAkun} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="px-3 py-2.5 font-mono font-bold text-emerald-600">{item.kodeAkun}</td>
                    <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-white">{item.namaAkun}</td>
                    <td className="px-3 py-2.5">
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {item.kelompokDana}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono">{formatIDR(item.saldoAwal)}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-emerald-600">{formatIDR(item.debitMutasi)}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-cyan-600">{formatIDR(item.kreditMutasi)}</td>
                    <td className="px-3 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {item.saldoAkhirDebit > 0 ? formatIDR(item.saldoAkhirDebit) : '-'}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {item.saldoAkhirKredit > 0 ? formatIDR(item.saldoAkhirKredit) : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
