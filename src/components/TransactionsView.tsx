import React, { useState } from 'react';
import { Transaksi, Akun, Muzaki, Mustahik, TipeTransaksi, KelompokDana, AsnafType, User } from '../types';
import { PlusCircle, CheckCircle, XCircle, FileText, ArrowRightLeft, DollarSign, HeartHandshake, Briefcase, Filter } from 'lucide-react';

interface TransactionsViewProps {
  transaksis: Transaksi[];
  coas: Akun[];
  muzakis: Muzaki[];
  mustahiks: Mustahik[];
  currentUser: User;
  onAddTransaksi: (trx: Partial<Transaksi>) => Promise<void>;
  onApproveTransaksi: (id: string) => Promise<void>;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transaksis,
  coas,
  muzakis,
  mustahiks,
  currentUser,
  onAddTransaksi,
  onApproveTransaksi
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'penerimaan' | 'penyaluran' | 'operasional' | 'daftar'>('penerimaan');
  const [filterType, setFilterType] = useState<string>('ALL');

  // Form states
  const [tanggal, setTanggal] = useState<string>(new Date().toISOString().substring(0, 10));
  const [kelompokDana, setKelompokDana] = useState<KelompokDana>('ZAKAT');
  const [muzakiId, setMuzakiId] = useState<string>('');
  const [mustahikId, setMustahikId] = useState<string>('');
  const [asnaf, setAsnaf] = useState<AsnafType>('FAKIR');
  const [akunKasBankId, setAkunKasBankId] = useState<string>('KB-04');
  const [akunLawanId, setAkunLawanId] = useState<string>('411');
  const [jumlah, setJumlah] = useState<number>(1000000);
  const [hakAmilNominal, setHakAmilNominal] = useState<number>(125000);
  const [keterangan, setKeterangan] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const kasBankAccounts = coas.filter(a => a.isKasBank);
  const revenueAccounts = coas.filter(a => a.kategori.startsWith('PENERIMAAN'));
  const expenseAccounts = coas.filter(a => a.kategori.startsWith('PENYALURAN') || a.kategori === 'BEBAN_AMIL');

  const handleJumlahChange = (val: number) => {
    setJumlah(val);
    if (kelompokDana === 'ZAKAT') setHakAmilNominal(val * 0.125);
    else if (kelompokDana === 'INFAK_SEDEKAH') setHakAmilNominal(val * 0.10);
    else setHakAmilNominal(0);
  };

  const handleSubmitPenerimaan = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const selectedMuzaki = muzakis.find(m => m.id === muzakiId);
      const kasAccount = kasBankAccounts.find(a => a.id === akunKasBankId);
      const lawanAccount = revenueAccounts.find(a => a.id === akunLawanId);

      await onAddTransaksi({
        tanggal,
        tipeTransaksi: 'PENERIMAAN_ZIS',
        kelompokDana,
        muzakiId,
        muzakiNama: selectedMuzaki?.nama || 'Muzaki Umum',
        akunKasBankId,
        akunKasBankNama: `${kasAccount?.namaAkun || 'Kas'} (${kasAccount?.kodeAkun || ''})`,
        akunLawanId,
        akunLawanNama: `${lawanAccount?.namaAkun || 'Penerimaan'} (${lawanAccount?.kodeAkun || ''})`,
        jumlah,
        hakAmilNominal,
        keterangan: keterangan || `Penerimaan ${kelompokDana} dari ${selectedMuzaki?.nama || 'Muzaki'}`,
        cabangId: 'CB-01',
        tahunBukuId: 'TB-2026',
        statusApproval: currentUser.role === 'KEUANGAN' || currentUser.role === 'SUPER_ADMIN' ? 'APPROVED' : 'PENDING',
        pembuatUser: currentUser.username
      });

      setKeterangan('');
      setJumlah(1000000);
      setActiveSubTab('daftar');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitPenyaluran = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const selectedMustahik = mustahiks.find(m => m.id === mustahikId);
      const kasAccount = kasBankAccounts.find(a => a.id === akunKasBankId);
      const lawanAccount = expenseAccounts.find(a => a.id === akunLawanId);

      await onAddTransaksi({
        tanggal,
        tipeTransaksi: 'PENYALURAN_MUSTAHIK',
        kelompokDana,
        asnaf,
        mustahikId,
        mustahikNama: selectedMustahik?.nama || 'Mustahik Dhuafa',
        akunKasBankId,
        akunKasBankNama: `${kasAccount?.namaAkun || 'Kas'} (${kasAccount?.kodeAkun || ''})`,
        akunLawanId,
        akunLawanNama: `${lawanAccount?.namaAkun || 'Penyaluran'} (${lawanAccount?.kodeAkun || ''})`,
        jumlah,
        keterangan: keterangan || `Penyaluran ${kelompokDana} Asnaf ${asnaf} - ${selectedMustahik?.nama || ''}`,
        cabangId: 'CB-01',
        tahunBukuId: 'TB-2026',
        statusApproval: currentUser.role === 'KEUANGAN' || currentUser.role === 'SUPER_ADMIN' ? 'APPROVED' : 'PENDING',
        pembuatUser: currentUser.username
      });

      setKeterangan('');
      setActiveSubTab('daftar');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitOperasional = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const kasAccount = kasBankAccounts.find(a => a.id === akunKasBankId);
      const lawanAccount = expenseAccounts.find(a => a.id === akunLawanId);

      await onAddTransaksi({
        tanggal,
        tipeTransaksi: 'OPERASIONAL_AMIL',
        kelompokDana: 'AMIL',
        akunKasBankId,
        akunKasBankNama: `${kasAccount?.namaAkun || 'Kas Amil'} (${kasAccount?.kodeAkun || ''})`,
        akunLawanId,
        akunLawanNama: `${lawanAccount?.namaAkun || 'Beban Amil'} (${lawanAccount?.kodeAkun || ''})`,
        jumlah,
        keterangan,
        cabangId: 'CB-01',
        tahunBukuId: 'TB-2026',
        statusApproval: 'APPROVED',
        pembuatUser: currentUser.username
      });

      setKeterangan('');
      setActiveSubTab('daftar');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredTransaksis = transaksis.filter(t => {
    if (filterType === 'ALL') return true;
    if (filterType === 'PENDING') return t.statusApproval === 'PENDING';
    return t.kelompokDana === filterType;
  });

  const formatIDR = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      {/* Sub-tab Selection Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Modul Transaksi & Tata Kelola Approval</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Input penerimaan ZIS, penyaluran mustahik, operasional amil & otomatisasi posting jurnal</p>
        </div>

        <div className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveSubTab('penerimaan')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
              activeSubTab === 'penerimaan'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <DollarSign className="h-3.5 w-3.5" />
            <span>+ Input Penerimaan ZIS</span>
          </button>

          <button
            onClick={() => setActiveSubTab('penyaluran')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
              activeSubTab === 'penyaluran'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            <span>+ Input Penyaluran</span>
          </button>

          <button
            onClick={() => setActiveSubTab('operasional')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
              activeSubTab === 'operasional'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>+ Beban Operasional Amil</span>
          </button>

          <button
            onClick={() => setActiveSubTab('daftar')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
              activeSubTab === 'daftar'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Daftar Transaksi ({transaksis.length})</span>
          </button>
        </div>
      </div>

      {/* Form: Input Penerimaan ZIS */}
      {activeSubTab === 'penerimaan' && (
        <form onSubmit={handleSubmitPenerimaan} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-2 dark:border-slate-800">
            Form Transaksi Penerimaan Zakat, Infak, Sedekah
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Tanggal Transaksi</label>
              <input
                type="date"
                value={tanggal}
                onChange={e => setTanggal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Kelompok Dana</label>
              <select
                value={kelompokDana}
                onChange={e => {
                  const val = e.target.value as KelompokDana;
                  setKelompokDana(val);
                  if (val === 'ZAKAT') setHakAmilNominal(jumlah * 0.125);
                  else if (val === 'INFAK_SEDEKAH') setHakAmilNominal(jumlah * 0.10);
                  else setHakAmilNominal(0);
                }}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="ZAKAT">Dana Zakat (Maks 12.5% Hak Amil)</option>
                <option value="INFAK_SEDEKAH">Dana Infak & Sedekah (Maks 20% Hak Amil)</option>
                <option value="NONHALAL">Dana Non-Halal</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Pilih Muzaki / Munfiq</label>
              <select
                value={muzakiId}
                onChange={e => setMuzakiId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">-- H. Bambang / H. Hikman / Umum --</option>
                {muzakis.map(m => (
                  <option key={m.id} value={m.id}>{m.nama} ({m.tipe})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Rekening Kas / Bank Penerima</label>
              <select
                value={akunKasBankId}
                onChange={e => setAkunKasBankId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {kasBankAccounts.map(a => (
                  <option key={a.id} value={a.id}>{a.namaAkun} ({a.kodeAkun})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Akun Kredit Penerimaan</label>
              <select
                value={akunLawanId}
                onChange={e => setAkunLawanId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {revenueAccounts.map(a => (
                  <option key={a.id} value={a.id}>{a.kodeAkun} - {a.namaAkun}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Jumlah Penerimaan (Rp)</label>
              <input
                type="number"
                value={jumlah}
                onChange={e => handleJumlahChange(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Alokasi Porsi Hak Amil Otomatis (Rp)
              </label>
              <input
                type="number"
                value={hakAmilNominal}
                onChange={e => setHakAmilNominal(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
              />
              <span className="text-[10px] text-slate-500">Porsi zakat net untuk mustahik: {formatIDR(jumlah - hakAmilNominal)}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Keterangan / Akad Transaksi</label>
              <input
                type="text"
                placeholder="Contoh: Zakat Maal H. Bambang Soewito tahun 2026"
                value={keterangan}
                onChange={e => setKeterangan(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 transition"
            >
              {isSubmitting ? 'Memproses...' : 'Simpan Transaksi Penerimaan'}
            </button>
          </div>
        </form>
      )}

      {/* Form: Input Penyaluran */}
      {activeSubTab === 'penyaluran' && (
        <form onSubmit={handleSubmitPenyaluran} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-2 dark:border-slate-800">
            Form Penyaluran Dana ZIS ke Mustahik / Program
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Tanggal Penyaluran</label>
              <input
                type="date"
                value={tanggal}
                onChange={e => setTanggal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Asnaf Mustahik (8 Asnaf)</label>
              <select
                value={asnaf}
                onChange={e => setAsnaf(e.target.value as AsnafType)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="FAKIR">Asnaf Fakir (Santunan Hidup)</option>
                <option value="MISKIN">Asnaf Miskin (Modal Usaha Mikro)</option>
                <option value="MUALLAF">Asnaf Muallaf (Penguatan Aqidah)</option>
                <option value="RIQAB">Asnaf Riqab (Pembebasan Jeratan)</option>
                <option value="GHARIM">Asnaf Gharim (Utang Darurat)</option>
                <option value="FISABILILLAH">Asnaf Fisabilillah (Dakwah & Guru Ngaji)</option>
                <option value="IBNU_SABIL">Asnaf Ibnu Sabil (Beasiswa & Musafir)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Pilih Penerima Mustahik</label>
              <select
                value={mustahikId}
                onChange={e => setMustahikId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">-- Ibu Maryam / Ahmad Subhan / Dhuafa --</option>
                {mustahiks.map(m => (
                  <option key={m.id} value={m.id}>{m.nama} ({m.asnaf})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Sumber Kas / Bank Pengeluaran</label>
              <select
                value={akunKasBankId}
                onChange={e => setAkunKasBankId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {kasBankAccounts.map(a => (
                  <option key={a.id} value={a.id}>{a.namaAkun} ({a.kodeAkun})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Akun Debet Beban Penyaluran</label>
              <select
                value={akunLawanId}
                onChange={e => setAkunLawanId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {expenseAccounts.map(a => (
                  <option key={a.id} value={a.id}>{a.kodeAkun} - {a.namaAkun}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Jumlah Bantuan (Rp)</label>
              <input
                type="number"
                value={jumlah}
                onChange={e => setJumlah(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Rincian Peruntukan & Program</label>
            <input
              type="text"
              placeholder="Contoh: Bantuan biaya kesehatan & obat-obatan medis dhuafa"
              value={keterangan}
              onChange={e => setKeterangan(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              required
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 transition"
            >
              {isSubmitting ? 'Memproses...' : 'Simpan Penyaluran Mustahik'}
            </button>
          </div>
        </form>
      )}

      {/* Form: Operasional Amil */}
      {activeSubTab === 'operasional' && (
        <form onSubmit={handleSubmitOperasional} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-2 dark:border-slate-800">
            Form Pengeluaran Operasional Amil BAZNAS
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Tanggal Pengeluaran</label>
              <input
                type="date"
                value={tanggal}
                onChange={e => setTanggal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Rekening Kas Amil</label>
              <select
                value={akunKasBankId}
                onChange={e => setAkunKasBankId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {kasBankAccounts.filter(a => a.kelompokDana === 'AMIL').map(a => (
                  <option key={a.id} value={a.id}>{a.namaAkun} ({a.kodeAkun})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Jenis Beban Amil</label>
              <select
                value={akunLawanId}
                onChange={e => setAkunLawanId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {expenseAccounts.filter(a => a.kategori === 'BEBAN_AMIL').map(a => (
                  <option key={a.id} value={a.id}>{a.kodeAkun} - {a.namaAkun}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Jumlah Beban (Rp)</label>
              <input
                type="number"
                value={jumlah}
                onChange={e => setJumlah(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Uraian Pengeluaran</label>
              <input
                type="text"
                placeholder="Contoh: Honorarium amil pelaksana bulan berjalan"
                value={keterangan}
                onChange={e => setKeterangan(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 transition"
            >
              {isSubmitting ? 'Memproses...' : 'Simpan Beban Operasional'}
            </button>
          </div>
        </form>
      )}

      {/* List of Transactions */}
      {activeSubTab === 'daftar' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Daftar Seluruh Transaksi Diinput</h3>

            <div className="flex items-center space-x-2">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterType}
                onChange={e => setFilterType(e.target.value)}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="ALL">Semua Dana</option>
                <option value="PENDING">Pending Approval</option>
                <option value="ZAKAT">Dana Zakat</option>
                <option value="INFAK_SEDEKAH">Dana Infak</option>
                <option value="AMIL">Dana Amil</option>
                <option value="NONHALAL">Non-Halal</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-3 py-2.5">No & Tanggal</th>
                  <th className="px-3 py-2.5">Tipe & Kelompok</th>
                  <th className="px-3 py-2.5">Muzaki / Mustahik</th>
                  <th className="px-3 py-2.5">Keterangan</th>
                  <th className="px-3 py-2.5 text-right">Jumlah</th>
                  <th className="px-3 py-2.5 text-center">Status & Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {filteredTransaksis.map(trx => (
                  <tr key={trx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="font-bold text-emerald-600 dark:text-emerald-400">{trx.noTransaksi}</div>
                      <div className="text-[10px] text-slate-400">{trx.tanggal}</div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                        {trx.kelompokDana}
                      </span>
                      {trx.asnaf && <div className="text-[10px] text-slate-500 mt-0.5">Asnaf: {trx.asnaf}</div>}
                    </td>
                    <td className="px-3 py-3">
                      {trx.muzakiNama || trx.mustahikNama || '-'}
                    </td>
                    <td className="px-3 py-3 max-w-xs truncate">{trx.keterangan}</td>
                    <td className="px-3 py-3 text-right font-bold text-slate-900 dark:text-white">
                      {formatIDR(trx.jumlah)}
                    </td>
                    <td className="px-3 py-3 text-center whitespace-nowrap">
                      {trx.statusApproval === 'APPROVED' ? (
                        <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          <CheckCircle className="mr-1 h-3 w-3" /> APPROVED
                        </span>
                      ) : (
                        <div className="flex items-center justify-center space-x-1">
                          <button
                            onClick={() => onApproveTransaksi(trx.id)}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 transition"
                          >
                            Setujui
                          </button>
                        </div>
                      )}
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
