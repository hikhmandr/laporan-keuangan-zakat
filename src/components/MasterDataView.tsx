import React, { useState } from 'react';
import { Akun, Muzaki, Mustahik, Cabang, TahunBuku, KasBank } from '../types';
import { Database, PlusCircle, Users, Heart, Building2, Calendar, Wallet, Search } from 'lucide-react';

interface MasterDataViewProps {
  coas: Akun[];
  muzakis: Muzaki[];
  mustahiks: Mustahik[];
  onAddCOA: (akun: Partial<Akun>) => Promise<void>;
  onAddMuzaki: (muzaki: Partial<Muzaki>) => Promise<void>;
  onAddMustahik: (mustahik: Partial<Mustahik>) => Promise<void>;
}

export const MasterDataView: React.FC<MasterDataViewProps> = ({
  coas,
  muzakis,
  mustahiks,
  onAddCOA,
  onAddMuzaki,
  onAddMustahik
}) => {
  const [activeTab, setActiveTab] = useState<'coa' | 'muzaki' | 'mustahik'>('coa');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Form COA
  const [showAddCOA, setShowAddCOA] = useState<boolean>(false);
  const [kodeAkun, setKodeAkun] = useState<string>('');
  const [namaAkun, setNamaAkun] = useState<string>('');
  const [kelompokDana, setKelompokDana] = useState<any>('ZAKAT');
  const [kategori, setKategori] = useState<any>('PENERIMAAN_ZAKAT');
  const [posisiNormal, setPosisiNormal] = useState<any>('KREDIT');
  const [saldoAwal, setSaldoAwal] = useState<number>(0);

  // Form Muzaki
  const [showAddMuzaki, setShowAddMuzaki] = useState<boolean>(false);
  const [namaMuzaki, setNamaMuzaki] = useState<string>('');
  const [tipeMuzaki, setTipeMuzaki] = useState<'INDIVIDU' | 'BADAN'>('INDIVIDU');
  const [nikNpwz, setNikNpwz] = useState<string>('');
  const [telepon, setTelepon] = useState<string>('');

  // Form Mustahik
  const [showAddMustahik, setShowAddMustahik] = useState<boolean>(false);
  const [namaMustahik, setNamaMustahik] = useState<string>('');
  const [asnafMustahik, setAsnafMustahik] = useState<any>('FAKIR');

  const handleCreateCOA = async (e: React.FormEvent) => {
    e.preventDefault();
    await onAddCOA({
      kodeAkun,
      namaAkun,
      kelompokDana,
      kategori,
      posisiLaporan: 'NERACA',
      posisiNormal,
      saldoAwal,
      saldoSaatIni: saldoAwal
    });
    setShowAddCOA(false);
    setKodeAkun('');
    setNamaAkun('');
  };

  const handleCreateMuzaki = async (e: React.FormEvent) => {
    e.preventDefault();
    await onAddMuzaki({
      nama: namaMuzaki,
      tipe: tipeMuzaki,
      nikNpwz,
      telepon
    });
    setShowAddMuzaki(false);
    setNamaMuzaki('');
  };

  const handleCreateMustahik = async (e: React.FormEvent) => {
    e.preventDefault();
    await onAddMustahik({
      nama: namaMustahik,
      asnaf: asnafMustahik,
      statusKelayakan: 'SANGAT_LAYAK'
    });
    setShowAddMustahik(false);
    setNamaMustahik('');
  };

  const formatIDR = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      {/* Header Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Master Data SIA Zakat & Kelola Entitas</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Chart of Accounts (COA), Data Muzaki, Mustahik 8 Asnaf, Kas/Bank & Cabang</p>
        </div>

        <div className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('coa')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
              activeTab === 'coa' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>Chart of Accounts ({coas.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('muzaki')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
              activeTab === 'muzaki' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Data Muzaki ({muzakis.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('mustahik')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 transition ${
              activeTab === 'mustahik' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            <span>Data Mustahik ({mustahiks.length})</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Cari master data..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
      </div>

      {/* Tab 1: COA */}
      {activeTab === 'coa' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Chart of Accounts (Bagan Akun Standar PSAK 409)</h3>
            <button
              onClick={() => setShowAddCOA(!showAddCOA)}
              className="flex items-center space-x-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Tambah Akun Baru</span>
            </button>
          </div>

          {showAddCOA && (
            <form onSubmit={handleCreateCOA} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Kode Akun (misal: 111.04)"
                  value={kodeAkun}
                  onChange={e => setKodeAkun(e.target.value)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                  required
                />
                <input
                  type="text"
                  placeholder="Nama Akun"
                  value={namaAkun}
                  onChange={e => setNamaAkun(e.target.value)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                  required
                />
                <select
                  value={kelompokDana}
                  onChange={e => setKelompokDana(e.target.value)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                >
                  <option value="ZAKAT">ZAKAT</option>
                  <option value="INFAK_SEDEKAH">INFAK_SEDEKAH</option>
                  <option value="AMIL">AMIL</option>
                  <option value="NONHALAL">NONHALAL</option>
                </select>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white">Simpan Akun</button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase font-semibold">
                <tr>
                  <th className="p-2.5">Kode</th>
                  <th className="p-2.5">Nama Akun</th>
                  <th className="p-2.5">Kelompok Dana</th>
                  <th className="p-2.5">Kategori</th>
                  <th className="p-2.5">Normal</th>
                  <th className="p-2.5 text-right">Saldo Awal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {coas.filter(a => a.namaAkun.toLowerCase().includes(searchTerm.toLowerCase()) || a.kodeAkun.includes(searchTerm)).map(a => (
                  <tr key={a.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-2.5 font-mono font-bold text-emerald-600">{a.kodeAkun}</td>
                    <td className="p-2.5 font-semibold text-slate-900 dark:text-white">{a.namaAkun}</td>
                    <td className="p-2.5">
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold dark:bg-slate-800">
                        {a.kelompokDana}
                      </span>
                    </td>
                    <td className="p-2.5 text-slate-500">{a.kategori}</td>
                    <td className="p-2.5 font-bold text-xs">{a.posisiNormal}</td>
                    <td className="p-2.5 text-right font-mono font-bold">{formatIDR(a.saldoAwal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Muzaki */}
      {activeTab === 'muzaki' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Master Data Muzaki & Munfiq</h3>
            <button
              onClick={() => setShowAddMuzaki(!showAddMuzaki)}
              className="flex items-center space-x-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Tambah Muzaki</span>
            </button>
          </div>

          {showAddMuzaki && (
            <form onSubmit={handleCreateMuzaki} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Nama Lengkap / Instansi"
                  value={namaMuzaki}
                  onChange={e => setNamaMuzaki(e.target.value)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                  required
                />
                <select
                  value={tipeMuzaki}
                  onChange={e => setTipeMuzaki(e.target.value as any)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                >
                  <option value="INDIVIDU">INDIVIDU</option>
                  <option value="BADAN">BADAN / PERUSAHAAN</option>
                </select>
                <input
                  type="text"
                  placeholder="NIK / NPWZ"
                  value={nikNpwz}
                  onChange={e => setNikNpwz(e.target.value)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white">Simpan Muzaki</button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase font-semibold">
                <tr>
                  <th className="p-2.5">Kode</th>
                  <th className="p-2.5">Nama Muzaki</th>
                  <th className="p-2.5">Tipe</th>
                  <th className="p-2.5">NIK / NPWZ</th>
                  <th className="p-2.5">Telepon</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {muzakis.map(m => (
                  <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-2.5 font-bold text-emerald-600">{m.kodeMuzaki}</td>
                    <td className="p-2.5 font-bold text-slate-900 dark:text-white">{m.nama}</td>
                    <td className="p-2.5"><span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{m.tipe}</span></td>
                    <td className="p-2.5 font-mono">{m.nikNpwz || '-'}</td>
                    <td className="p-2.5">{m.telepon || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Mustahik */}
      {activeTab === 'mustahik' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Master Data Mustahik (8 Asnaf)</h3>
            <button
              onClick={() => setShowAddMustahik(!showAddMustahik)}
              className="flex items-center space-x-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Tambah Mustahik</span>
            </button>
          </div>

          {showAddMustahik && (
            <form onSubmit={handleCreateMustahik} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Nama Mustahik"
                  value={namaMustahik}
                  onChange={e => setNamaMustahik(e.target.value)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                  required
                />
                <select
                  value={asnafMustahik}
                  onChange={e => setAsnafMustahik(e.target.value)}
                  className="rounded-lg border px-3 py-1.5 text-xs dark:bg-slate-900 dark:text-white"
                >
                  <option value="FAKIR">FAKIR</option>
                  <option value="MISKIN">MISKIN</option>
                  <option value="MUALLAF">MUALLAF</option>
                  <option value="FISABILILLAH">FISABILILLAH</option>
                  <option value="IBNU_SABIL">IBNU_SABIL</option>
                </select>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white">Simpan Mustahik</button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase font-semibold">
                <tr>
                  <th className="p-2.5">Kode</th>
                  <th className="p-2.5">Nama Mustahik</th>
                  <th className="p-2.5">Asnaf</th>
                  <th className="p-2.5">Status Kelayakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {mustahiks.map(m => (
                  <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-2.5 font-bold text-emerald-600">{m.kodeMustahik}</td>
                    <td className="p-2.5 font-bold text-slate-900 dark:text-white">{m.nama}</td>
                    <td className="p-2.5"><span className="rounded bg-cyan-100 px-2 py-0.5 text-[10px] font-bold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">{m.asnaf}</span></td>
                    <td className="p-2.5 font-semibold text-emerald-600">{m.statusKelayakan}</td>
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
