import React from 'react';
import { UserRole, User } from '../types';
import { ShieldCheck, Calendar, Building2, FileSpreadsheet, Moon, Sun, UserCheck, ShieldAlert, Database } from 'lucide-react';

interface HeaderProps {
  currentUser: User;
  onRoleChange: (role: UserRole) => void;
  selectedCabang: string;
  onCabangChange: (cabang: string) => void;
  selectedTahun: string;
  onTahunChange: (tahun: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  sheetSynced: boolean;
  onOpenSheetSync: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  onRoleChange,
  selectedCabang,
  onCabangChange,
  selectedTahun,
  onTahunChange,
  darkMode,
  onToggleDarkMode,
  sheetSynced,
  onOpenSheetSync
}) => {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur transition-colors dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-100 sm:px-6">
      {/* Brand & Subtitle */}
      <div className="flex items-center space-x-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-500/20">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
              SIA ZAKAT <span className="text-emerald-600 dark:text-emerald-400">PSAK 409</span>
            </h1>
            <span className="hidden rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 sm:inline-block">
              BAZNAS Syariah
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            Sistem Informasi Akuntansi Zakat, Infak, Sedekah & Operational Amil
          </p>
        </div>
      </div>

      {/* Control Bar: Firebase Badge, Cabang, Tahun Buku, Sheet Badge, Dark Mode & Role Switcher */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Firebase Firestore Status Badge */}
        <div 
          className="hidden xl:flex items-center space-x-1.5 rounded-lg border border-amber-200 bg-amber-50/80 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"
          title="Firebase Firestore Backend Realtime Sync Active"
        >
          <Database className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          <span>Firebase DB</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
        </div>

        {/* Google Sheets Sync Badge */}
        <button
          onClick={onOpenSheetSync}
          title="Integrasi Google Sheets Live"
          className={`hidden md:flex items-center space-x-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
            sheetSynced
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <FileSpreadsheet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>G-Sheets Live</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </button>

        {/* Cabang Selector */}
        <div className="hidden lg:flex items-center space-x-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 dark:border-slate-700 dark:bg-slate-800 text-xs">
          <Building2 className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={selectedCabang}
            onChange={(e) => onCabangChange(e.target.value)}
            className="bg-transparent font-medium text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
          >
            <option value="CB-01">BAZNAS Pusat</option>
            <option value="CB-02">Cabang Bandung</option>
            <option value="CB-03">Cabang Surabaya</option>
          </select>
        </div>

        {/* Tahun Buku Selector */}
        <div className="hidden sm:flex items-center space-x-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 dark:border-slate-700 dark:bg-slate-800 text-xs">
          <Calendar className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={selectedTahun}
            onChange={(e) => onTahunChange(e.target.value)}
            className="bg-transparent font-medium text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
          >
            <option value="TB-2026">TB 2026 (Aktif)</option>
            <option value="TB-2025">TB 2025 (Tutup)</option>
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition"
          title="Ganti Mode Gelap / Terang"
        >
          {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Role Switcher (Super Admin, Keuangan, Auditor, Pimpinan) */}
        <div className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center px-1.5 py-0.5 text-xs text-slate-500 dark:text-slate-400">
            {currentUser.role === 'SUPER_ADMIN' && <ShieldAlert className="h-3.5 w-3.5 mr-1 text-rose-500" />}
            {currentUser.role === 'KEUANGAN' && <UserCheck className="h-3.5 w-3.5 mr-1 text-emerald-500" />}
            <span className="font-semibold text-slate-800 dark:text-slate-200 hidden md:inline">
              {currentUser.namaLengkap}
            </span>
          </div>

          <select
            value={currentUser.role}
            onChange={(e) => onRoleChange(e.target.value as UserRole)}
            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 outline-none cursor-pointer"
            title="Simulasi Akses Hak Role"
          >
            <option value="SUPER_ADMIN">Super Admin</option>
            <option value="ADMIN">Staf Admin</option>
            <option value="KEUANGAN">Keuangan</option>
            <option value="AUDITOR">Auditor PSAK</option>
            <option value="PIMPINAN">Pimpinan</option>
          </select>
        </div>
      </div>
    </header>
  );
};
