import React from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  BookOpenCheck, 
  BookMarked, 
  FileText, 
  Database, 
  FileSpreadsheet, 
  History, 
  FileCode2, 
  Settings 
} from 'lucide-react';

export type TabType = 
  | 'dashboard' 
  | 'transaksi' 
  | 'jurnal' 
  | 'buku-besar' 
  | 'laporan' 
  | 'master-data' 
  | 'sheets-sync' 
  | 'audit-trail' 
  | 'reverse-engineering' 
  | 'settings';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  pendingApprovalCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  pendingApprovalCount
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Utama', icon: LayoutDashboard },
    { id: 'transaksi', label: 'Transaksi & Approval', icon: Receipt, badge: pendingApprovalCount },
    { id: 'jurnal', label: 'Jurnal Umum (Double Entry)', icon: BookOpenCheck },
    { id: 'buku-besar', label: 'Buku Besar & Neraca Saldo', icon: BookMarked },
    { id: 'laporan', label: 'Laporan Keuangan PSAK 409', icon: FileText },
    { id: 'master-data', label: 'Master Data & COA', icon: Database },
    { id: 'sheets-sync', label: 'Integrasi Google Sheets', icon: FileSpreadsheet },
    { id: 'audit-trail', label: 'Audit Trail System', icon: History },
    { id: 'reverse-engineering', label: 'Analisis & Dokumentasi', icon: FileCode2 },
    { id: 'settings', label: 'Pengaturan & Backup', icon: Settings }
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/50 flex flex-col justify-between">
      <div className="space-y-1">
        <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Navigasi Modul SIA
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as TabType)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30 dark:bg-emerald-600'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-white text-emerald-700'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Compliance Footer Card */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <div className="font-semibold text-emerald-900 dark:text-emerald-300">PSAK 409 Compliant</div>
        <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400 leading-tight">
          Akuntansi Zakat, Infak, Sedekah & Tata Kelola Keuangan BAZNAS RI
        </p>
      </div>
    </aside>
  );
};
