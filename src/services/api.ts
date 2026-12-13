import { Akun, Muzaki, Mustahik, Transaksi, Jurnal, AuditLog, User, LaporanPosisiKeuangan, LaporanPerubahanDana, RasioKeuangan } from '../types';

export async function fetchCOAs(): Promise<Akun[]> {
  const res = await fetch('/api/coa');
  const json = await res.json();
  return json.data || [];
}

export async function createCOA(akun: Partial<Akun>): Promise<Akun> {
  const res = await fetch('/api/coa', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(akun)
  });
  const json = await res.json();
  return json.data;
}

export async function fetchMuzakis(): Promise<Muzaki[]> {
  const res = await fetch('/api/muzaki');
  const json = await res.json();
  return json.data || [];
}

export async function createMuzaki(muzaki: Partial<Muzaki>): Promise<Muzaki> {
  const res = await fetch('/api/muzaki', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(muzaki)
  });
  const json = await res.json();
  return json.data;
}

export async function fetchMustahiks(): Promise<Mustahik[]> {
  const res = await fetch('/api/mustahik');
  const json = await res.json();
  return json.data || [];
}

export async function createMustahik(mustahik: Partial<Mustahik>): Promise<Mustahik> {
  const res = await fetch('/api/mustahik', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(mustahik)
  });
  const json = await res.json();
  return json.data;
}

export async function fetchTransaksis(): Promise<Transaksi[]> {
  const res = await fetch('/api/transaksi');
  const json = await res.json();
  return json.data || [];
}

export async function createTransaksi(trx: Partial<Transaksi>): Promise<Transaksi> {
  const res = await fetch('/api/transaksi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(trx)
  });
  const json = await res.json();
  return json.data;
}

export async function approveTransaksi(id: string, approver: string): Promise<Transaksi> {
  const res = await fetch(`/api/transaksi/${id}/approve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ approver })
  });
  const json = await res.json();
  return json.data;
}

export async function fetchJurnals(): Promise<Jurnal[]> {
  const res = await fetch('/api/jurnal');
  const json = await res.json();
  return json.data || [];
}

export async function createManualJurnal(jurnal: Partial<Jurnal>): Promise<Jurnal> {
  const res = await fetch('/api/jurnal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(jurnal)
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return json.data;
}

export async function fetchGeneralLedger(akunId: string) {
  const res = await fetch(`/api/buku-besar?akunId=${akunId}`);
  return await res.json();
}

export async function fetchTrialBalance() {
  const res = await fetch('/api/neraca-saldo');
  const json = await res.json();
  return json.data || [];
}

export async function fetchLaporanPosisiKeuangan(): Promise<LaporanPosisiKeuangan> {
  const res = await fetch('/api/laporan/posisi-keuangan');
  const json = await res.json();
  return json.report;
}

export async function fetchLaporanPerubahanDana(): Promise<LaporanPerubahanDana> {
  const res = await fetch('/api/laporan/perubahan-dana');
  const json = await res.json();
  return json.report;
}

export async function fetchRasioKeuangan(): Promise<RasioKeuangan> {
  const res = await fetch('/api/laporan/rasio');
  const json = await res.json();
  return json.rasio;
}

export async function fetchAuditLogs(): Promise<AuditLog[]> {
  const res = await fetch('/api/audit-logs');
  const json = await res.json();
  return json.data || [];
}

export async function loginUser(username: string): Promise<User> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username })
  });
  const json = await res.json();
  return json.user;
}

export async function fetchGoogleSheetsInfo(spreadsheetId: string) {
  const res = await fetch('/api/sheets/fetch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ spreadsheetId })
  });
  return await res.json();
}

export async function exportDatabaseBackup() {
  const res = await fetch('/api/system/backup');
  return await res.json();
}

export async function restoreDatabaseBackup(data: any) {
  const res = await fetch('/api/system/restore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return await res.json();
}
