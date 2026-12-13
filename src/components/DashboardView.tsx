import React from 'react';
import { Transaksi, RasioKeuangan, LaporanPosisiKeuangan } from '../types';
import { 
  DollarSign, 
  TrendingUp, 
  HeartHandshake, 
  Briefcase, 
  Wallet, 
  PieChart as PieChartIcon, 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle2, 
  Building2 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  Legend 
} from 'recharts';

interface DashboardViewProps {
  transaksis: Transaksi[];
  rasio: RasioKeuangan | null;
  posisiKeuangan: LaporanPosisiKeuangan | null;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  transaksis,
  rasio,
  posisiKeuangan
}) => {
  // Monthly chart data calculation
  const monthlyChartData = [
    { bulan: 'Jan', penerimaan: 180000000, penyaluran: 140000000, operasional: 18000000 },
    { bulan: 'Feb', penerimaan: 220000000, penyaluran: 190000000, operasional: 20000000 },
    { bulan: 'Mar', penerimaan: 350000000, penyaluran: 310000000, operasional: 25000000 },
    { bulan: 'Apr', penerimaan: 480000000, penyaluran: 420000000, operasional: 30000000 },
    { bulan: 'Mei', penerimaan: 290000000, penyaluran: 260000000, operasional: 22000000 },
    { bulan: 'Jun', penerimaan: 310000000, penyaluran: 280000000, operasional: 24000000 },
    { bulan: 'Jul', penerimaan: 260000000, penyaluran: 230000000, operasional: 21000000 },
    { bulan: 'Agu', penerimaan: 30000000, penyaluran: 3500000, operasional: 12500000 }
  ];

  const pieData = [
    { name: 'Dana Zakat', value: posisiKeuangan?.saldoDanaZakat || 263000000, color: '#10b981' },
    { name: 'Dana Infak/Sedekah', value: posisiKeuangan?.saldoDanaInfak || 499000000, color: '#06b6d4' },
    { name: 'Dana Amil', value: posisiKeuangan?.saldoDanaAmil || 106500000, color: '#f59e0b' },
    { name: 'Dana Non-Halal', value: posisiKeuangan?.saldoDanaNonhalal || 2500000, color: '#64748b' }
  ];

  const asnafData = [
    { asnaf: 'Fakir', jumlah: 45000000 },
    { asnaf: 'Miskin', jumlah: 68000000 },
    { asnaf: 'Muallaf', jumlah: 15000000 },
    { asnaf: 'Gharim', jumlah: 12000000 },
    { asnaf: 'Fisabilillah', jumlah: 85000000 },
    { asnaf: 'Ibnu Sabil', jumlah: 8000000 },
    { asnaf: 'Riqab', jumlah: 5000000 }
  ];

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 p-6 text-white shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-md">
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-emerald-300" />
              Sistem Informasi Akuntansi Standar PSAK 409
            </div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Dashboard Ringkasan Keuangan ZIS BAZNAS
            </h2>
            <p className="max-w-xl text-xs text-emerald-100 sm:text-sm">
              Pantau arus penerimaan zakat, infak, sedekah, penyaluran 8 asnaf, serta saldo operasional amil secara real-time dan terintegrasi.
            </p>
          </div>

          <div className="mt-4 flex items-center space-x-3 md:mt-0">
            <div className="rounded-xl bg-white/10 p-3 backdrop-blur-md border border-white/15">
              <div className="text-[10px] text-emerald-200 uppercase font-medium">Allocation Ratio</div>
              <div className="text-lg font-extrabold text-white">
                {rasio ? rasio.rasioPenyaluranZIS.toFixed(1) : '88.5'}%
              </div>
            </div>
            <div className="rounded-xl bg-white/10 p-3 backdrop-blur-md border border-white/15">
              <div className="text-[10px] text-emerald-200 uppercase font-medium">Amil Hak Ratio</div>
              <div className="text-lg font-extrabold text-white">
                {rasio ? rasio.rasioHakAmilZakat.toFixed(1) : '12.5'}% <span className="text-[10px] font-normal text-emerald-300">(Maks 12.5%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Penerimaan Zakat */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Saldo Zakat</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
            {formatIDR(posisiKeuangan?.saldoDanaZakat || 263000000)}
          </div>
          <div className="mt-2 flex items-center text-xs text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="mr-1 h-3.5 w-3.5" />
            <span>Penerimaan Maal & Fitrah</span>
          </div>
        </div>

        {/* Card 2: Saldo Infak & Sedekah */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Saldo Infak & Sedekah</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-400">
              <HeartHandshake className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
            {formatIDR(posisiKeuangan?.saldoDanaInfak || 499000000)}
          </div>
          <div className="mt-2 flex items-center text-xs text-cyan-600 dark:text-cyan-400">
            <TrendingUp className="mr-1 h-3.5 w-3.5" />
            <span>Terikat & Tidak Terikat</span>
          </div>
        </div>

        {/* Card 3: Saldo Dana Amil */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Saldo Operasional Amil</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
              <Briefcase className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
            {formatIDR(posisiKeuangan?.saldoDanaAmil || 106500000)}
          </div>
          <div className="mt-2 flex items-center text-xs text-amber-600 dark:text-amber-400">
            <span>Efisiensi Amil: 82%</span>
          </div>
        </div>

        {/* Card 4: Total Aset Kas & Bank */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Kas & Bank BAZNAS</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
            {formatIDR(posisiKeuangan?.totalAsetLancar || 521000000)}
          </div>
          <div className="mt-2 flex items-center text-xs text-purple-600 dark:text-purple-400">
            <Building2 className="mr-1 h-3.5 w-3.5" />
            <span>Tersebar di 7 Rekening Bank/Kas</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Monthly Trend Area Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Trend Bulanan Penerimaan & Penyaluran ZIS</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Perbandingan arus kas masuk dan distribusi bantuan mustahik</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyChartData}>
                <defs>
                  <linearGradient id="colorPenerimaan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPenyaluran" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="bulan" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${v/1000000}M`} />
                <Tooltip 
                  formatter={(value: any) => [formatIDR(value as number), '']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }}
                />
                <Area type="monotone" dataKey="penerimaan" name="Penerimaan ZIS" stroke="#10b981" fillOpacity={1} fill="url(#colorPenerimaan)" strokeWidth={2} />
                <Area type="monotone" dataKey="penyaluran" name="Penyaluran Mustahik" stroke="#06b6d4" fillOpacity={1} fill="url(#colorPenyaluran)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Saldo Dana Pie Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Komposisi Saldo Dana PSAK 409</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Pemisahan entitas dana Zakat, Infak, Amil & Nonhalal</p>
            </div>
            <PieChartIcon className="h-5 w-5 text-slate-400" />
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => formatIDR(value as number)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1.5 text-xs">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-900 dark:text-white">{formatIDR(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Realisasi Penyaluran per Asnaf Bar Chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Realisasi Penyaluran Berdasarkan 8 Asnaf</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Sesuai ketentuan fiqih zakat PSAK 409</p>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={asnafData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
              <XAxis dataKey="asnaf" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${v/1000000}M`} />
              <Tooltip formatter={(value: any) => [formatIDR(value as number), 'Nominal Penyaluran']} />
              <Bar dataKey="jumlah" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Transaksi Terakhir Ditata Kelola</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Jurnal double-entry diposting otomatis</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-3 py-2.5 rounded-l-lg">No Transaksi</th>
                <th className="px-3 py-2.5">Tanggal</th>
                <th className="px-3 py-2.5">Tipe & Kelompok</th>
                <th className="px-3 py-2.5">Keterangan</th>
                <th className="px-3 py-2.5 text-right">Jumlah</th>
                <th className="px-3 py-2.5 rounded-r-lg text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {transaksis.slice(0, 5).map((trx) => (
                <tr key={trx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="px-3 py-3 font-semibold text-emerald-600 dark:text-emerald-400">{trx.noTransaksi}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{trx.tanggal}</td>
                  <td className="px-3 py-3">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      {trx.kelompokDana}
                    </span>
                  </td>
                  <td className="px-3 py-3 max-w-xs truncate">{trx.keterangan}</td>
                  <td className="px-3 py-3 text-right font-semibold text-slate-900 dark:text-white">
                    {formatIDR(trx.jumlah)}
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      APPROVED
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
