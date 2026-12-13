import React, { useState, useEffect } from 'react';
import { UserRole, User, Akun, Transaksi, Jurnal, Muzaki, Mustahik, LaporanPosisiKeuangan, RasioKeuangan } from './types';
import { 
  fetchCOAs, 
  createCOA, 
  fetchMuzakis, 
  createMuzaki, 
  fetchMustahiks, 
  createMustahik, 
  fetchTransaksis, 
  createTransaksi, 
  approveTransaksi, 
  fetchJurnals, 
  createManualJurnal, 
  fetchLaporanPosisiKeuangan, 
  fetchRasioKeuangan, 
  loginUser 
} from './services/api';
import { Header } from './components/Header';
import { Sidebar, TabType } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { TransactionsView } from './components/TransactionsView';
import { JournalsView } from './components/JournalsView';
import { LedgerView } from './components/LedgerView';
import { FinancialReportsView } from './components/FinancialReportsView';
import { MasterDataView } from './components/MasterDataView';
import { GoogleSheetsSyncView } from './components/GoogleSheetsSyncView';
import { AuditTrailView } from './components/AuditTrailView';
import { ReverseEngineeringDocView } from './components/ReverseEngineeringDocView';
import { SettingsView } from './components/SettingsView';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'usr-1',
    username: 'superadmin',
    namaLengkap: 'Super Admin BAZNAS',
    email: 'admin@baznas.go.id',
    role: 'SUPER_ADMIN',
    cabangId: 'CB-01'
  });

  const [selectedCabang, setSelectedCabang] = useState<string>('CB-01');
  const [selectedTahun, setSelectedTahun] = useState<string>('TB-2026');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sheetSynced, setSheetSynced] = useState<boolean>(true);

  // App Data State
  const [coas, setCoas] = useState<Akun[]>([]);
  const [transaksis, setTransaksis] = useState<Transaksi[]>([]);
  const [jurnals, setJurnals] = useState<Jurnal[]>([]);
  const [muzakis, setMuzakis] = useState<Muzaki[]>([]);
  const [mustahiks, setMustahiks] = useState<Mustahik[]>([]);
  const [posisiKeuangan, setPosisiKeuangan] = useState<LaporanPosisiKeuangan | null>(null);
  const [rasio, setRasio] = useState<RasioKeuangan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadAllData();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [cList, tList, jList, mList, msList, pos, ras] = await Promise.all([
        fetchCOAs(),
        fetchTransaksis(),
        fetchJurnals(),
        fetchMuzakis(),
        fetchMustahiks(),
        fetchLaporanPosisiKeuangan(),
        fetchRasioKeuangan()
      ]);
      setCoas(cList);
      setTransaksis(tList);
      setJurnals(jList);
      setMuzakis(mList);
      setMustahiks(msList);
      setPosisiKeuangan(pos);
      setRasio(ras);
    } catch (err) {
      console.error('Failed loading SIA data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleChange = async (newRole: UserRole) => {
    const roleMap: Record<UserRole, string> = {
      SUPER_ADMIN: 'superadmin',
      ADMIN: 'admin',
      KEUANGAN: 'keuangan',
      AUDITOR: 'auditor',
      PIMPINAN: 'pimpinan'
    };
    const user = await loginUser(roleMap[newRole]);
    setCurrentUser(user);
  };

  const handleAddCOA = async (akun: Partial<Akun>) => {
    await createCOA(akun);
    await loadAllData();
  };

  const handleAddMuzaki = async (muzaki: Partial<Muzaki>) => {
    await createMuzaki(muzaki);
    await loadAllData();
  };

  const handleAddMustahik = async (mustahik: Partial<Mustahik>) => {
    await createMustahik(mustahik);
    await loadAllData();
  };

  const handleAddTransaksi = async (trx: Partial<Transaksi>) => {
    await createTransaksi(trx);
    await loadAllData();
  };

  const handleApproveTransaksi = async (id: string) => {
    await approveTransaksi(id, currentUser.username);
    await loadAllData();
  };

  const handleAddManualJurnal = async (jurnal: Partial<Jurnal>) => {
    await createManualJurnal(jurnal);
    await loadAllData();
  };

  const pendingApprovalCount = transaksis.filter(t => t.statusApproval === 'PENDING').length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100 font-sans flex flex-col">
      {/* Top Header Navigation */}
      <Header
        currentUser={currentUser}
        onRoleChange={handleRoleChange}
        selectedCabang={selectedCabang}
        onCabangChange={setSelectedCabang}
        selectedTahun={selectedTahun}
        onTahunChange={setSelectedTahun}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        sheetSynced={sheetSynced}
        onOpenSheetSync={() => setActiveTab('sheets-sync')}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Menu */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          pendingApprovalCount={pendingApprovalCount}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {isLoading ? (
              <div className="flex h-64 items-center justify-center">
                <div className="flex flex-col items-center space-y-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Memuat Sistem Informasi Akuntansi Zakat PSAK 409...
                  </span>
                </div>
              </div>
            ) : (
              <>
                {activeTab === 'dashboard' && (
                  <DashboardView
                    transaksis={transaksis}
                    rasio={rasio}
                    posisiKeuangan={posisiKeuangan}
                  />
                )}

                {activeTab === 'transaksi' && (
                  <TransactionsView
                    transaksis={transaksis}
                    coas={coas}
                    muzakis={muzakis}
                    mustahiks={mustahiks}
                    currentUser={currentUser}
                    onAddTransaksi={handleAddTransaksi}
                    onApproveTransaksi={handleApproveTransaksi}
                  />
                )}

                {activeTab === 'jurnal' && (
                  <JournalsView
                    jurnals={jurnals}
                    coas={coas}
                    currentUser={currentUser}
                    onAddManualJurnal={handleAddManualJurnal}
                  />
                )}

                {activeTab === 'buku-besar' && <LedgerView coas={coas} />}

                {activeTab === 'laporan' && <FinancialReportsView />}

                {activeTab === 'master-data' && (
                  <MasterDataView
                    coas={coas}
                    muzakis={muzakis}
                    mustahiks={mustahiks}
                    onAddCOA={handleAddCOA}
                    onAddMuzaki={handleAddMuzaki}
                    onAddMustahik={handleAddMustahik}
                  />
                )}

                {activeTab === 'sheets-sync' && <GoogleSheetsSyncView />}

                {activeTab === 'audit-trail' && <AuditTrailView />}

                {activeTab === 'reverse-engineering' && <ReverseEngineeringDocView />}

                {activeTab === 'settings' && <SettingsView />}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
