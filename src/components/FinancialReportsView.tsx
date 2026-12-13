import React, { useState, useEffect } from 'react';
import { LaporanPosisiKeuangan, LaporanPerubahanDana, RasioKeuangan } from '../types';
import { fetchLaporanPosisiKeuangan, fetchLaporanPerubahanDana, fetchRasioKeuangan } from '../services/api';
import { FileText, Download, Printer, CheckCircle2, AlertCircle, PieChart, ShieldCheck } from 'lucide-react';
import * as XLSX from 'xlsx';

export const FinancialReportsView: React.FC = () => {
  const [activeReport, setActiveReport] = useState<'posisi-keuangan' | 'perubahan-dana' | 'arus-kas' | 'aset-kelolaan' | 'calk' | 'rasio'>('posisi-keuangan');
  const [posisiKeuangan, setPosisiKeuangan] = useState<LaporanPosisiKeuangan | null>(null);
  const [perubahanDana, setPerubahanDana] = useState<LaporanPerubahanDana | null>(null);
  const [rasio, setRasio] = useState<RasioKeuangan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setIsLoading(true);
    try {
      const [pos, per, ras] = await Promise.all([
        fetchLaporanPosisiKeuangan(),
        fetchLaporanPerubahanDana(),
        fetchRasioKeuangan()
      ]);
      setPosisiKeuangan(pos);
      setPerubahanDana(per);
      setRasio(ras);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportExcel = () => {
    const workbook = XLSX.utils.book_new();
    
    if (posisiKeuangan) {
      const wsNeraca = XLSX.utils.json_to_sheet([
        { Kategori: 'ASET LANCAR', Total: posisiKeuangan.totalAsetLancar },
        { Kategori: 'ASET NON LANCAR', Total: posisiKeuangan.totalAsetNonLancar },
        { Kategori: 'TOTAL ASET', Total: posisiKeuangan.totalAset },
        { Kategori: 'TOTAL KEWAJIBAN', Total: posisiKeuangan.totalKewajibanLancar },
        { Kategori: 'SALDO DANA ZAKAT', Total: posisiKeuangan.saldoDanaZakat },
        { Kategori: 'SALDO DANA INFAK', Total: posisiKeuangan.saldoDanaInfak },
        { Kategori: 'SALDO DANA AMIL', Total: posisiKeuangan.saldoDanaAmil },
        { Kategori: 'SALDO DANA NONHALAL', Total: posisiKeuangan.saldoDanaNonhalal },
        { Kategori: 'TOTAL SALDO DANA', Total: posisiKeuangan.totalSaldoDana }
      ]);
      XLSX.utils.book_append_sheet(workbook, wsNeraca, 'Posisi_Keuangan');
    }

    XLSX.writeFile(workbook, `Laporan_Keuangan_PSAK409_BAZNAS.xlsx`);
  };

  const formatIDR = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      {/* Report Header & Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Laporan Keuangan PSAK 409 & Rasio BAZNAS</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Standar Akuntansi Keuangan Zakat, Infak, Sedekah & Pertanggungjawaban Publik</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Printer className="h-3.5 w-3.5 text-slate-500" />
            <span>Cetak PDF</span>
          </button>

          <button
            onClick={handleExportExcel}
            className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5 text-emerald-600" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800 text-xs font-semibold">
        <button
          onClick={() => setActiveReport('posisi-keuangan')}
          className={`rounded-xl px-3.5 py-2 transition ${
            activeReport === 'posisi-keuangan'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          1. Laporan Posisi Keuangan (Neraca)
        </button>

        <button
          onClick={() => setActiveReport('perubahan-dana')}
          className={`rounded-xl px-3.5 py-2 transition ${
            activeReport === 'perubahan-dana'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          2. Laporan Perubahan Dana (ZIS)
        </button>

        <button
          onClick={() => setActiveReport('arus-kas')}
          className={`rounded-xl px-3.5 py-2 transition ${
            activeReport === 'arus-kas'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          3. Laporan Arus Kas
        </button>

        <button
          onClick={() => setActiveReport('aset-kelolaan')}
          className={`rounded-xl px-3.5 py-2 transition ${
            activeReport === 'aset-kelolaan'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          4. Perubahan Aset Kelolaan
        </button>

        <button
          onClick={() => setActiveReport('calk')}
          className={`rounded-xl px-3.5 py-2 transition ${
            activeReport === 'calk'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          5. CaLK & Kebijakan
        </button>

        <button
          onClick={() => setActiveReport('rasio')}
          className={`rounded-xl px-3.5 py-2 transition ${
            activeReport === 'rasio'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          6. Rasio Keuangan BAZNAS
        </button>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Menghitung Laporan Keuangan PSAK 409...</div>
      ) : (
        <>
          {/* Report 1: Laporan Posisi Keuangan */}
          {activeReport === 'posisi-keuangan' && posisiKeuangan && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
              <div className="text-center space-y-1 border-b pb-4 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">BADAN AMIL ZAKAT NASIONAL (BAZNAS)</h3>
                <h4 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">LAPORAN POSISI KEUANGAN (NERACA)</h4>
                <p className="text-xs text-slate-500">Per 31 Agustus 2026 (Sesuai PSAK 409)</p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 text-xs">
                {/* ASET */}
                <div className="space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white uppercase border-b pb-1 text-sm text-emerald-600">A. ASET</div>

                  <div className="space-y-2">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">Aset Lancar</div>
                    {posisiKeuangan.asetLancar.map((item, idx) => (
                      <div key={idx} className="flex justify-between pl-3 text-slate-600 dark:text-slate-400">
                        <span>{item.account}</span>
                        <span className="font-mono">{formatIDR(item.nominal)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between border-t pt-1 font-bold text-slate-900 dark:text-white">
                      <span>Total Aset Lancar</span>
                      <span className="font-mono text-emerald-600">{formatIDR(posisiKeuangan.totalAsetLancar)}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">Aset Non-Lancar & Aset Kelolaan</div>
                    {posisiKeuangan.asetNonLancar.map((item, idx) => (
                      <div key={idx} className="flex justify-between pl-3 text-slate-600 dark:text-slate-400">
                        <span>{item.account}</span>
                        <span className="font-mono">{formatIDR(item.nominal)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between border-t pt-1 font-bold text-slate-900 dark:text-white">
                      <span>Total Aset Non-Lancar</span>
                      <span className="font-mono text-emerald-600">{formatIDR(posisiKeuangan.totalAsetNonLancar)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between rounded-lg bg-emerald-50 p-3 font-extrabold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 text-sm">
                    <span>JUMLAH ASET</span>
                    <span className="font-mono">{formatIDR(posisiKeuangan.totalAset)}</span>
                  </div>
                </div>

                {/* KEWAJIBAN & SALDO DANA */}
                <div className="space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white uppercase border-b pb-1 text-sm text-cyan-600">B. KEWAJIBAN & SALDO DANA</div>

                  <div className="space-y-2">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">Kewajiban Jangka Pendek</div>
                    {posisiKeuangan.kewajibanLancar.map((item, idx) => (
                      <div key={idx} className="flex justify-between pl-3 text-slate-600 dark:text-slate-400">
                        <span>{item.account}</span>
                        <span className="font-mono">{formatIDR(item.nominal)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between border-t pt-1 font-bold text-slate-900 dark:text-white">
                      <span>Total Kewajiban</span>
                      <span className="font-mono text-cyan-600">{formatIDR(posisiKeuangan.totalKewajibanLancar)}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">Saldo Dana (PSAK 409 Entitas Separasi)</div>
                    <div className="flex justify-between pl-3 text-slate-600 dark:text-slate-400">
                      <span>Saldo Dana Zakat</span>
                      <span className="font-mono">{formatIDR(posisiKeuangan.saldoDanaZakat)}</span>
                    </div>
                    <div className="flex justify-between pl-3 text-slate-600 dark:text-slate-400">
                      <span>Saldo Dana Infak / Sedekah</span>
                      <span className="font-mono">{formatIDR(posisiKeuangan.saldoDanaInfak)}</span>
                    </div>
                    <div className="flex justify-between pl-3 text-slate-600 dark:text-slate-400">
                      <span>Saldo Dana Amil</span>
                      <span className="font-mono">{formatIDR(posisiKeuangan.saldoDanaAmil)}</span>
                    </div>
                    <div className="flex justify-between pl-3 text-slate-600 dark:text-slate-400">
                      <span>Saldo Dana Non-Halal</span>
                      <span className="font-mono">{formatIDR(posisiKeuangan.saldoDanaNonhalal)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-1 font-bold text-slate-900 dark:text-white">
                      <span>Total Saldo Dana</span>
                      <span className="font-mono text-cyan-600">{formatIDR(posisiKeuangan.totalSaldoDana)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between rounded-lg bg-cyan-50 p-3 font-extrabold text-cyan-900 dark:bg-cyan-950/60 dark:text-cyan-200 text-sm">
                    <span>JUMLAH KEWAJIBAN & SALDO DANA</span>
                    <span className="font-mono">{formatIDR(posisiKeuangan.totalKewajibanDanSaldoDana)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Report 2: Laporan Perubahan Dana */}
          {activeReport === 'perubahan-dana' && perubahanDana && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
              <div className="text-center space-y-1 border-b pb-4 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">BADAN AMIL ZAKAT NASIONAL (BAZNAS)</h3>
                <h4 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">LAPORAN PERUBAHAN DANA (ZIS & AMIL)</h4>
                <p className="text-xs text-slate-500">Untuk Periode yang Berakhir 31 Agustus 2026</p>
              </div>

              <div className="overflow-x-auto text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-200 uppercase font-bold">
                    <tr>
                      <th className="p-3">Uraian Komponen Dana</th>
                      <th className="p-3 text-right">Dana Zakat</th>
                      <th className="p-3 text-right">Dana Infak/Sedekah</th>
                      <th className="p-3 text-right">Dana Amil</th>
                      <th className="p-3 text-right">Dana Non-Halal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">Saldo Awal Dana</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaZakat.saldoAwal)}</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaInfak.saldoAwal)}</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaAmil.saldoAwal)}</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaNonhalal.saldoAwal)}</td>
                    </tr>

                    <tr className="bg-emerald-50/50 dark:bg-emerald-950/20 font-semibold">
                      <td className="p-3 text-emerald-800 dark:text-emerald-300">PENERIMAAN DANA</td>
                      <td className="p-3 text-right font-mono text-emerald-600">{formatIDR(perubahanDana.danaZakat.totalPenerimaan)}</td>
                      <td className="p-3 text-right font-mono text-emerald-600">{formatIDR(perubahanDana.danaInfak.totalPenerimaan)}</td>
                      <td className="p-3 text-right font-mono text-emerald-600">{formatIDR(perubahanDana.danaAmil.totalPenerimaan)}</td>
                      <td className="p-3 text-right font-mono text-emerald-600">{formatIDR(perubahanDana.danaNonhalal.penerimaan)}</td>
                    </tr>

                    <tr className="bg-rose-50/50 dark:bg-rose-950/20 font-semibold">
                      <td className="p-3 text-rose-800 dark:text-rose-300">PENYALURAN / BEBAN OPERASIONAL</td>
                      <td className="p-3 text-right font-mono text-rose-600">({formatIDR(perubahanDana.danaZakat.totalPenyaluran)})</td>
                      <td className="p-3 text-right font-mono text-rose-600">({formatIDR(perubahanDana.danaInfak.totalPenyaluran)})</td>
                      <td className="p-3 text-right font-mono text-rose-600">({formatIDR(perubahanDana.danaAmil.totalBeban)})</td>
                      <td className="p-3 text-right font-mono text-rose-600">({formatIDR(perubahanDana.danaNonhalal.penyaluran)})</td>
                    </tr>

                    <tr>
                      <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">Transfer Hak Amil (Penyisihan)</td>
                      <td className="p-3 text-right font-mono text-amber-600">({formatIDR(perubahanDana.danaZakat.transferHakAmil)})</td>
                      <td className="p-3 text-right font-mono text-amber-600">({formatIDR(perubahanDana.danaInfak.transferHakAmil)})</td>
                      <td className="p-3 text-right font-mono text-emerald-600">+{formatIDR(perubahanDana.danaAmil.totalPenerimaan)}</td>
                      <td className="p-3 text-right font-mono">-</td>
                    </tr>

                    <tr className="bg-emerald-100/60 dark:bg-emerald-900/60 font-extrabold text-emerald-950 dark:text-emerald-100">
                      <td className="p-3">SALDO AKHIR DANA</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaZakat.saldoAkhir)}</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaInfak.saldoAkhir)}</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaAmil.saldoAkhir)}</td>
                      <td className="p-3 text-right font-mono">{formatIDR(perubahanDana.danaNonhalal.saldoAkhir)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Report 6: Rasio Keuangan BAZNAS */}
          {activeReport === 'rasio' && rasio && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
              <div className="text-center space-y-1 border-b pb-4 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">INDIKATOR KINERJA & RASIO KEUANGAN BAZNAS</h3>
                <p className="text-xs text-slate-500">Kepatuhan Syariah & Standar Transparansi Tata Kelola ZIS</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                <div className="rounded-xl border border-slate-200 p-4 space-y-2 dark:border-slate-800">
                  <span className="font-semibold text-slate-500">Rasio Penyaluran (Allocation)</span>
                  <div className="text-2xl font-extrabold text-emerald-600">{rasio.rasioPenyaluranZIS.toFixed(1)}%</div>
                  <p className="text-[11px] text-slate-500">Persentase dana ZIS disalurkan ke mustahik dibanding penerimaan.</p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 space-y-2 dark:border-slate-800">
                  <span className="font-semibold text-slate-500">Hak Amil Zakat</span>
                  <div className="text-2xl font-extrabold text-amber-600">{rasio.rasioHakAmilZakat.toFixed(1)}%</div>
                  <p className="text-[11px] text-slate-500">Hak amil zakat (Maksimal 12.5% / 1/8 porsi sesuai fiqih).</p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 space-y-2 dark:border-slate-800">
                  <span className="font-semibold text-slate-500">Efisiensi Operasional Amil</span>
                  <div className="text-2xl font-extrabold text-cyan-600">{rasio.rasioEfisiensiAmil.toFixed(1)}%</div>
                  <p className="text-[11px] text-slate-500">Rasio beban operasional amil terhadap total penerimaan hak amil.</p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 space-y-2 dark:border-slate-800">
                  <span className="font-semibold text-slate-500">Rasio Likuiditas</span>
                  <div className="text-2xl font-extrabold text-purple-600">{rasio.rasioLikuiditas.toFixed(0)}%</div>
                  <p className="text-[11px] text-slate-500">Kemampuan kas/bank membayar kewajiban penyaluran lancar.</p>
                </div>
              </div>
            </div>
          )}

          {/* Fallback info for other report tabs */}
          {(activeReport === 'arus-kas' || activeReport === 'aset-kelolaan' || activeReport === 'calk') && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4 text-xs text-slate-700 dark:text-slate-300">
              <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase">
                {activeReport === 'arus-kas' && 'Laporan Arus Kas Direct Method (PSAK 409)'}
                {activeReport === 'aset-kelolaan' && 'Laporan Perubahan Aset Kelolaan Mustahik'}
                {activeReport === 'calk' && 'Catatan atas Laporan Keuangan (CaLK) BAZNAS'}
              </h3>
              <p className="leading-relaxed">
                {activeReport === 'arus-kas' && 'Menyajikan penerimaan kas dari muzaki, pembayaran kas kepada mustahik 8 asnaf, pengeluaran kas operasional amil, dan saldo akhir kas & bank terpisah per entitas dana.'}
                {activeReport === 'aset-kelolaan' && 'Mencatat penambahan, pengurangan, dan penyusutan aset produktif dhuafa (Gedung Rumah Sehat BAZNAS, Klinik Dhuafa, Ambulans Layanan Bencana).'}
                {activeReport === 'calk' && 'Rincian pengakuan akuntansi sesuai PSAK 409: Zakat diakui sebagai penambahan dana zakat saat kas/aset diterima. Hak amil diakui maksimal 12.5% untuk zakat dan 20% untuk infak/sedekah.'}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
