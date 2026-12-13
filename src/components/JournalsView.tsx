import React, { useState } from 'react';
import { Jurnal, Akun, User } from '../types';
import { PlusCircle, CheckCircle2, AlertTriangle, BookOpenCheck, Search, Filter } from 'lucide-react';

interface JournalsViewProps {
  jurnals: Jurnal[];
  coas: Akun[];
  currentUser: User;
  onAddManualJurnal: (jurnal: Partial<Jurnal>) => Promise<void>;
}

export const JournalsView: React.FC<JournalsViewProps> = ({
  jurnals,
  coas,
  currentUser,
  onAddManualJurnal
}) => {
  const [showManualForm, setShowManualForm] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [tanggal, setTanggal] = useState<string>(new Date().toISOString().substring(0, 10));
  const [keterangan, setKeterangan] = useState<string>('');
  
  // Multiline journal rows
  const [rows, setRows] = useState<{ akunId: string; debit: number; kredit: number; keterangan: string }[]>([
    { akunId: '121', debit: 5000000, kredit: 0, keterangan: 'Debet Kas' },
    { akunId: '411', debit: 0, kredit: 5000000, keterangan: 'Kredit Penerimaan' }
  ]);

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const totalDeb = rows.reduce((s, r) => s + (Number(r.debit) || 0), 0);
  const totalKre = rows.reduce((s, r) => s + (Number(r.kredit) || 0), 0);
  const isBalanced = totalDeb === totalKre && totalDeb > 0;

  const handleAddRow = () => {
    setRows([...rows, { akunId: coas[0]?.id || '111', debit: 0, kredit: 0, keterangan: '' }]);
  };

  const handleRemoveRow = (idx: number) => {
    if (rows.length <= 2) return;
    setRows(rows.filter((_, i) => i !== idx));
  };

  const handleRowChange = (idx: number, field: string, val: any) => {
    const updated = [...rows];
    updated[idx] = { ...updated[idx], [field]: val };
    setRows(updated);
  };

  const handleSubmitManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isBalanced) {
      setErrorMessage('Total Debit harus sama dengan Total Kredit!');
      return;
    }
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const details = rows.map(r => {
        const foundAkun = coas.find(a => a.id === r.akunId);
        return {
          id: `JD-${Date.now()}-${Math.random()}`,
          jurnalId: '',
          akunId: r.akunId,
          kodeAkun: foundAkun?.kodeAkun || '100',
          namaAkun: foundAkun?.namaAkun || 'Akun',
          debit: Number(r.debit) || 0,
          kredit: Number(r.kredit) || 0,
          keterangan: r.keterangan || keterangan
        };
      });

      await onAddManualJurnal({
        tanggal,
        keterangan,
        details,
        createdBy: currentUser.username,
        cabangId: 'CB-01',
        tahunBukuId: 'TB-2026'
      });

      setShowManualForm(false);
      setKeterangan('');
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal menyimpan jurnal manual');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredJurnals = jurnals.filter(j => {
    if (!searchTerm) return true;
    return j.noJurnal.toLowerCase().includes(searchTerm.toLowerCase()) || 
           j.keterangan.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const formatIDR = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Jurnal Umum (Double Entry Accounting)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pencatatan berpasangan otomatis & penyesuaian manual teruji balance</p>
        </div>

        <button
          onClick={() => setShowManualForm(!showManualForm)}
          className="flex items-center space-x-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-emerald-700 transition"
        >
          <PlusCircle className="h-4 w-4" />
          <span>{showManualForm ? 'Tutup Form' : 'Input Jurnal Manual (Multiline)'}</span>
        </button>
      </div>

      {/* Form Input Jurnal Manual */}
      {showManualForm && (
        <form onSubmit={handleSubmitManual} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between border-b pb-2 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Form Entry Jurnal Manual Double-Entry
            </h3>
            <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              isBalanced ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
            }`}>
              {isBalanced ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
              <span>{isBalanced ? 'BALANCE (SAMA)' : 'TIDAK BALANCE'}</span>
            </div>
          </div>

          {errorMessage && (
            <div className="rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
              {errorMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Tanggal Jurnal</label>
              <input
                type="date"
                value={tanggal}
                onChange={e => setTanggal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Keterangan / Uraian Transaksi</label>
              <input
                type="text"
                placeholder="Contoh: Penyesuaian penyusutan aset inventaris kantor amil"
                value={keterangan}
                onChange={e => setKeterangan(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>
          </div>

          {/* Multiline Rows Table */}
          <div className="space-y-2 pt-2">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">Baris Akun Debit & Kredit</div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase font-semibold">
                  <tr>
                    <th className="p-2">Nama Akun (COA)</th>
                    <th className="p-2 w-36 text-right">Debit (Rp)</th>
                    <th className="p-2 w-36 text-right">Kredit (Rp)</th>
                    <th className="p-2">Rincian Baris</th>
                    <th className="p-2 w-12 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {rows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-2">
                        <select
                          value={row.akunId}
                          onChange={e => handleRowChange(idx, 'akunId', e.target.value)}
                          className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        >
                          {coas.map(a => (
                            <option key={a.id} value={a.id}>{a.kodeAkun} - {a.namaAkun} ({a.kelompokDana})</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          value={row.debit}
                          onChange={e => handleRowChange(idx, 'debit', Number(e.target.value))}
                          className="w-full text-right font-bold rounded-lg border border-slate-200 px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          value={row.kredit}
                          onChange={e => handleRowChange(idx, 'kredit', Number(e.target.value))}
                          className="w-full text-right font-bold rounded-lg border border-slate-200 px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          placeholder="Catatan baris..."
                          value={row.keterangan}
                          onChange={e => handleRowChange(idx, 'keterangan', e.target.value)}
                          className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveRow(idx)}
                          className="text-rose-500 hover:text-rose-700 font-bold"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={handleAddRow}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                + Tambah Baris Akun
              </button>

              <div className="flex items-center space-x-4 text-xs font-bold">
                <div>Total Debit: <span className="text-emerald-600">{formatIDR(totalDeb)}</span></div>
                <div>Total Kredit: <span className="text-cyan-600">{formatIDR(totalKre)}</span></div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              disabled={isSubmitting || !isBalanced}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 disabled:opacity-50 transition"
            >
              {isSubmitting ? 'Memposting...' : 'Post Jurnal Manual'}
            </button>
          </div>
        </form>
      )}

      {/* Jurnal List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Buku Jurnal Umum Diposting</h3>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari no jurnal / keterangan..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredJurnals.map(j => (
            <div key={j.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
              <div className="flex flex-wrap items-center justify-between text-xs border-b border-slate-200 pb-2 dark:border-slate-700">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{j.noJurnal}</span>
                  {j.noTransaksiRef && (
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                      Ref: {j.noTransaksiRef}
                    </span>
                  )}
                  <span className="text-slate-400">|</span>
                  <span className="text-slate-500 dark:text-slate-400">{j.tanggal}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    BALANCED (2-Sided)
                  </span>
                  <span className="text-slate-500 font-semibold">{formatIDR(j.totalDebit)}</span>
                </div>
              </div>

              <p className="text-xs font-medium text-slate-800 dark:text-slate-200">{j.keterangan}</p>

              {/* Detail Lines Table */}
              <div className="overflow-x-auto pt-1">
                <table className="w-full text-left text-xs">
                  <thead className="text-[10px] text-slate-400 uppercase font-semibold">
                    <tr>
                      <th className="py-1 px-2">Kode & Nama Akun</th>
                      <th className="py-1 px-2 text-right">Debit (Rp)</th>
                      <th className="py-1 px-2 text-right">Kredit (Rp)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/50 dark:divide-slate-700/50 text-slate-700 dark:text-slate-300">
                    {j.details.map((d, idx) => (
                      <tr key={idx}>
                        <td className="py-1.5 px-2">
                          <span className="font-mono text-slate-500 dark:text-slate-400 mr-2">{d.kodeAkun}</span>
                          <span className={d.debit > 0 ? 'font-semibold text-slate-900 dark:text-white' : 'pl-4 text-slate-600 dark:text-slate-400'}>
                            {d.namaAkun}
                          </span>
                        </td>
                        <td className="py-1.5 px-2 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                          {d.debit > 0 ? formatIDR(d.debit) : '-'}
                        </td>
                        <td className="py-1.5 px-2 text-right font-mono font-semibold text-cyan-600 dark:text-cyan-400">
                          {d.kredit > 0 ? formatIDR(d.kredit) : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
