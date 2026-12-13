export type KelompokDana = 'ZAKAT' | 'INFAK_SEDEKAH' | 'AMIL' | 'NONHALAL';

export type PosisiNormal = 'DEBIT' | 'KREDIT';

export type PosisiLaporan = 'NERACA' | 'PERUBAHAN_DANA' | 'ARUS_KAS' | 'CATATAN';

export type KategoriAkun = 
  | 'ASET_LANCAR' 
  | 'ASET_NON_LANCAR' 
  | 'KEWAJIBAN_LANCAR' 
  | 'SALDO_DANA' 
  | 'PENERIMAAN_ZAKAT' 
  | 'PENERIMAAN_INFAK' 
  | 'PENERIMAAN_AMIL' 
  | 'PENERIMAAN_NONHALAL' 
  | 'PENYALURAN_ZAKAT' 
  | 'PENYALURAN_INFAK' 
  | 'BEBAN_AMIL' 
  | 'PENYALURAN_NONHALAL';

export type AsnafType = 
  | 'FAKIR' 
  | 'MISKIN' 
  | 'AMIL' 
  | 'MUALLAF' 
  | 'RIQAB' 
  | 'GHARIM' 
  | 'FISABILILLAH' 
  | 'IBNU_SABIL';

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'KEUANGAN' | 'AUDITOR' | 'PIMPINAN';

export interface Akun {
  id: string;
  kodeAkun: string;
  namaAkun: string;
  kelompokDana: KelompokDana;
  kategori: KategoriAkun;
  posisiLaporan: PosisiLaporan;
  posisiNormal: PosisiNormal;
  saldoAwal: number;
  saldoSaatIni: number;
  deskripsi?: string;
  isKasBank?: boolean;
}

export interface Muzaki {
  id: string;
  kodeMuzaki: string;
  nama: string;
  tipe: 'INDIVIDU' | 'BADAN';
  nikNpwz?: string;
  telepon?: string;
  email?: string;
  alamat?: string;
  kategoriFavorit?: string;
  createdAt: string;
}

export interface Mustahik {
  id: string;
  kodeMustahik: string;
  nama: string;
  asnaf: AsnafType;
  nikNpwz?: string;
  telepon?: string;
  alamat?: string;
  statusKelayakan: 'SANGAT_LAYAK' | 'LAYAK' | 'DALAM_TINJAUAN' | 'TIDAK_LAYAK';
  createdAt: string;
}

export interface Cabang {
  id: string;
  kodeCabang: string;
  namaCabang: string;
  alamat?: string;
  penanggungJawab?: string;
}

export interface TahunBuku {
  id: string;
  tahun: number;
  nama: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  status: 'TERBUKA' | 'DITUTUP';
  isAktif: boolean;
}

export interface KasBank {
  id: string;
  kodeAccount: string;
  namaKasBank: string;
  nomorRekening?: string;
  namaBank?: string;
  kelompokDana: KelompokDana;
  saldo: number;
}

export type TipeTransaksi = 'PENERIMAAN_ZIS' | 'PENYALURAN_MUSTAHIK' | 'OPERASIONAL_AMIL' | 'PENERIMAAN_NONHALAL' | 'MUTASI_KAS';

export type StatusApproval = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Transaksi {
  id: string;
  noTransaksi: string;
  tanggal: string;
  tipeTransaksi: TipeTransaksi;
  kelompokDana: KelompokDana;
  asnaf?: AsnafType;
  muzakiId?: string;
  muzakiNama?: string;
  mustahikId?: string;
  mustahikNama?: string;
  akunKasBankId: string;
  akunKasBankNama: string;
  akunLawanId: string;
  akunLawanNama: string;
  jumlah: number;
  hakAmilNominal?: number; // porsi hak amil otomatis
  keterangan: string;
  cabangId: string;
  tahunBukuId: string;
  statusApproval: StatusApproval;
  pembuatUser: string;
  approverUser?: string;
  buktiUrl?: string;
  createdAt: string;
}

export interface JurnalDetail {
  id: string;
  jurnalId: string;
  akunId: string;
  kodeAkun: string;
  namaAkun: string;
  debit: number;
  kredit: number;
  keterangan?: string;
}

export interface Jurnal {
  id: string;
  noJurnal: string;
  noTransaksiRef?: string;
  tanggal: string;
  keterangan: string;
  cabangId: string;
  tahunBukuId: string;
  details: JurnalDetail[];
  totalDebit: number;
  totalKredit: number;
  isBalanced: boolean;
  createdBy: string;
  createdAt: string;
}

export interface GeneralLedgerEntry {
  tanggal: string;
  noJurnal: string;
  keterangan: string;
  debit: number;
  kredit: number;
  saldoRunning: number;
}

export interface TrialBalanceEntry {
  kodeAkun: string;
  namaAkun: string;
  kelompokDana: KelompokDana;
  posisiNormal: PosisiNormal;
  saldoAwal: number;
  debitMutasi: number;
  kreditMutasi: number;
  saldoAkhirDebit: number;
  saldoAkhirKredit: number;
}

// Laporan Keuangan PSAK 409 Interfaces
export interface LaporanPosisiKeuangan {
  asetLancar: { account: string; nominal: number }[];
  totalAsetLancar: number;
  asetNonLancar: { account: string; nominal: number }[];
  totalAsetNonLancar: number;
  totalAset: number;

  kewajibanLancar: { account: string; nominal: number }[];
  totalKewajibanLancar: number;

  saldoDanaZakat: number;
  saldoDanaInfak: number;
  saldoDanaAmil: number;
  saldoDanaNonhalal: number;
  totalSaldoDana: number;

  totalKewajibanDanSaldoDana: number;
  isBalanced: boolean;
}

export interface LaporanPerubahanDana {
  danaZakat: {
    saldoAwal: number;
    penerimaan: { nama: string; jumlah: number }[];
    totalPenerimaan: number;
    penyaluran: { nama: string; jumlah: number }[];
    totalPenyaluran: number;
    transferHakAmil: number;
    saldoAkhir: number;
  };
  danaInfak: {
    saldoAwal: number;
    penerimaan: { nama: string; jumlah: number }[];
    totalPenerimaan: number;
    penyaluran: { nama: string; jumlah: number }[];
    totalPenyaluran: number;
    transferHakAmil: number;
    saldoAkhir: number;
  };
  danaAmil: {
    saldoAwal: number;
    penerimaanHakAmilZakat: number;
    penerimaanHakAmilInfak: number;
    penerimaanLainnya: number;
    totalPenerimaan: number;
    bebanOperasional: { nama: string; jumlah: number }[];
    totalBeban: number;
    saldoAkhir: number;
  };
  danaNonhalal: {
    saldoAwal: number;
    penerimaan: number;
    penyaluran: number;
    saldoAkhir: number;
  };
}

export interface RasioKeuangan {
  rasioPenyaluranZIS: number; // (Penyaluran ZIS / Penerimaan ZIS) * 100%
  rasioHakAmilZakat: number;  // (Hak Amil Zakat / Penerimaan Zakat) * 100% (Maks 12.5%)
  rasioEfisiensiAmil: number; // (Beban Amil / Total Hak Amil) * 100%
  rasioLikuiditas: number;    // (Kas & Bank / Kewajiban Lancar) * 100%
}

export interface User {
  id: string;
  username: string;
  namaLengkap: string;
  email: string;
  role: UserRole;
  cabangId: string;
  token?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  username: string;
  role: string;
  aksi: string;
  entitas: string;
  detail: string;
  ipAddress?: string;
}

export interface SheetSyncConfig {
  spreadsheetId: string;
  lastSyncedAt?: string;
  autoSync: boolean;
  status: 'IDLE' | 'SYNCING' | 'SUCCESS' | 'ERROR';
  errorMessage?: string;
}
