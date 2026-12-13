import React, { useState } from 'react';
import { FileCode2, Database, ShieldCheck, Layers, Cpu, Server, CheckCircle2, ChevronRight } from 'lucide-react';

export const ReverseEngineeringDocView: React.FC = () => {
  const [activeTahap, setActiveTahap] = useState<number>(1);

  const tahapList = [
    { id: 1, title: 'Tahap 1: Analisis Workbook Excel Reverse Engineering' },
    { id: 2, title: 'Tahap 2: Entity Relationship Diagram (ERD 3NF)' },
    { id: 3, title: 'Tahap 3: Database Schema SQL DDL' },
    { id: 4, title: 'Tahap 4: API Specification RESTful' },
    { id: 5, title: 'Tahap 5: Wireframe UI & Layout' },
    { id: 6, title: 'Tahap 6: Struktur Project Full-Stack' },
    { id: 7, title: 'Tahap 7: Logika Akuntansi & Rules PSAK 409' },
    { id: 8, title: 'Tahap 8: Keamanan Enkripsi Data' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Dokumentasi & Laporan Analisis Reverse Engineering</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Analisis menyeluruh workbook Excel SIA Zakat ke arsitektur web modern scalable</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Step Navigation Sidebar */}
        <div className="space-y-1 lg:col-span-1">
          {tahapList.map((tahap) => (
            <button
              key={tahap.id}
              onClick={() => setActiveTahap(tahap.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-left transition ${
                activeTahap === tahap.id
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <span>{tahap.title}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ))}
        </div>

        {/* Content Display Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-3 space-y-4 text-xs text-slate-700 dark:text-slate-300">
          {activeTahap === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
                <FileCode2 className="mr-2 h-5 w-5 text-emerald-600" />
                Tahap 1: Hasil Analisis Workbook Excel (Sistem Informasi Akuntansi Zakat BAZNAS)
              </h3>
              <p className="leading-relaxed">
                Hasil reverse engineering terhadap workbook Excel SIA Zakat mengidentifikasi 6 worksheet utama dengan aliran data transaksi terintegrasi:
              </p>

              <div className="space-y-3 font-mono">
                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <div className="font-bold text-emerald-600">1. Sheet AKUN (Chart of Accounts)</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                    Berisi master data akun terklasifikasi 5 kelompok: Aset (100), Kewajiban (200), Saldo Dana (300), Penerimaan (400), dan Penyaluran/Beban (500). Mendukung klasifikasi PSAK 409: Zakat, Infak Terikat, Infak Tidak Terikat, Amil, dan Nonhalal.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <div className="font-bold text-emerald-600">2. Sheet TRANSAKSI</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                    Form pencatatan transaksi kas/bank penerimaan ZIS, penyaluran ke 8 asnaf mustahik, dan beban amil. Menggunakan rumus <code className="bg-slate-200 px-1 py-0.5 rounded text-rose-600">VLOOKUP</code> dan <code className="bg-slate-200 px-1 py-0.5 rounded text-rose-600">INDEX-MATCH</code> untuk mengisi nama akun dan nominal hak amil otomatis (12.5% zakat & 10% infak).
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <div className="font-bold text-emerald-600">3. Sheet JURNAL</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                    Sistem pencatatan double-entry. Menggunakan validasi <code className="bg-slate-200 px-1 py-0.5 rounded text-rose-600">IF(SUM(Debit)=SUM(Kredit), "OK", "ERROR")</code> untuk menjamin keseimbangan debit-kredit.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <div className="font-bold text-emerald-600">4. Sheet BUKU BESAR & NERACA SALDO</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                    Menggunakan rumus <code className="bg-slate-200 px-1 py-0.5 rounded text-rose-600">SUMIFS(Jurnal!Debit, Jurnal!KodeAkun, A1)</code> untuk menghitung mutasi debit/kredit dan saldo running per periode/tahun buku.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <div className="font-bold text-emerald-600">5. Sheet LAPORAN PSAK 409</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                    Menghasilkan Laporan Posisi Keuangan, Laporan Perubahan Dana, Laporan Arus Kas, Perubahan Aset Kelolaan, dan CaLK secara otomatis.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTahap === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
                <Database className="mr-2 h-5 w-5 text-emerald-600" />
                Tahap 2: Entity Relationship Diagram (ERD Normalized 3NF)
              </h3>
              <p className="leading-relaxed">
                Seluruh entitas database dirancang telah memenuhi Normalisasi 3NF (Third Normal Form) untuk menghilangkan redundansi data:
              </p>

              <div className="bg-slate-950 p-4 rounded-xl text-emerald-400 font-mono text-[11px] overflow-x-auto space-y-2">
                <div>[users] 1 --- * [transaksi] (pembuatUser)</div>
                <div>[cabang] 1 --- * [transaksi] & [jurnal]</div>
                <div>[tahun_buku] 1 --- * [transaksi] & [jurnal]</div>
                <div>[akun / coa] 1 --- * [jurnal_detail] (akun_id)</div>
                <div>[muzaki] 1 --- * [transaksi] (muzaki_id)</div>
                <div>[mustahik] 1 --- * [transaksi] (mustahik_id)</div>
                <div>[transaksi] 1 --- 1 [jurnal] (no_transaksi_ref)</div>
                <div>[jurnal] 1 --- * [jurnal_detail] (jurnal_id)</div>
              </div>
            </div>
          )}

          {activeTahap === 3 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
                <Server className="mr-2 h-5 w-5 text-emerald-600" />
                Tahap 3: Database Schema SQL DDL (PostgreSQL)
              </h3>
              <p>PostgreSQL DDL script dengan indeks, foreign keys, created_at, updated_at, dan deleted_at (soft delete):</p>
              <pre className="bg-slate-950 p-4 rounded-xl text-slate-200 font-mono text-[11px] overflow-x-auto">
{`CREATE TABLE coas (
  id VARCHAR(36) PRIMARY KEY,
  kode_akun VARCHAR(20) UNIQUE NOT NULL,
  nama_akun VARCHAR(150) NOT NULL,
  kelompok_dana VARCHAR(30) NOT NULL, -- ZAKAT, INFAK_SEDEKAH, AMIL, NONHALAL
  kategori VARCHAR(50) NOT NULL,
  posisi_normal VARCHAR(10) NOT NULL, -- DEBIT / KREDIT
  saldo_awal NUMERIC(15,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL
);

CREATE TABLE transaksi (
  id VARCHAR(36) PRIMARY KEY,
  no_transaksi VARCHAR(50) UNIQUE NOT NULL,
  tanggal DATE NOT NULL,
  tipe_transaksi VARCHAR(50) NOT NULL,
  kelompok_dana VARCHAR(30) NOT NULL,
  jumlah NUMERIC(15,2) NOT NULL,
  hak_amil_nominal NUMERIC(15,2) DEFAULT 0,
  keterangan TEXT,
  status_approval VARCHAR(20) DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}
              </pre>
            </div>
          )}

          {activeTahap >= 4 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
                <ShieldCheck className="mr-2 h-5 w-5 text-emerald-600" />
                Tahap {activeTahap}: Spesifikasi API, UI Wireframe & Arsitektur Keamanan
              </h3>
              <div className="space-y-2 leading-relaxed">
                <p><strong>Keamanan & Enkripsi:</strong> Menggunakan enkripsi SSL/TLS 1.3 pada transmisi API, hash sandi password Argon2/Bcrypt, dan token JWT bertandatangan HMAC-SHA256.</p>
                <p><strong>Sesuai PSAK 409:</strong> Memisahkan pelaporan entitas dana zakat, dana infak/sedekah, dana amil, dan dana nonhalal secara ketat tanpa percampuran kas.</p>
                <p><strong>Deployment:</strong> Siap dideploy pada Cloud Run / Container Docker berbasis Node/Express/Vite & PostgreSQL.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
