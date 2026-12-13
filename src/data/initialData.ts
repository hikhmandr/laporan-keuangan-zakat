import { Muzaki, Mustahik, Cabang, TahunBuku, KasBank, Transaksi, Jurnal, AuditLog } from '../types';

export const INITIAL_CABANG: Cabang[] = [
  { id: 'CB-01', kodeCabang: 'PST', namaCabang: 'BAZNAS Pusat / Utama', alamat: 'Jl. Matraman Raya No. 134, Jakarta Pusat', penanggungJawab: 'Drs. H. Ahmad Fauzi, M.Si' },
  { id: 'CB-02', kodeCabang: 'BDG', namaCabang: 'BAZNAS Cabang Bandung', alamat: 'Jl. Soekarno Hatta No. 45, Bandung', penanggungJawab: 'H. Syarifuddin, S.Ag' },
  { id: 'CB-03', kodeCabang: 'SBY', namaCabang: 'BAZNAS Cabang Surabaya', alamat: 'Jl. Pemuda No. 88, Surabaya', penanggungJawab: 'Hj. Nani Rahmawati, M.M' }
];

export const INITIAL_TAHUN_BUKU: TahunBuku[] = [
  { id: 'TB-2025', tahun: 2025, nama: 'Tahun Buku 2025', tanggalMulai: '2025-01-01', tanggalSelesai: '2025-12-31', status: 'DITUTUP', isAktif: false },
  { id: 'TB-2026', tahun: 2026, nama: 'Tahun Buku 2026', tanggalMulai: '2026-01-01', tanggalSelesai: '2026-12-31', status: 'TERBUKA', isAktif: true }
];

export const INITIAL_KAS_BANK: KasBank[] = [
  { id: 'KB-01', kodeAccount: '111.01', namaKasBank: 'Kas Utama Zakat', kelompokDana: 'ZAKAT', saldo: 15000000 },
  { id: 'KB-02', kodeAccount: '111.02', namaKasBank: 'Kas Utama Infak & Sedekah', kelompokDana: 'INFAK_SEDEKAH', saldo: 10000000 },
  { id: 'KB-03', kodeAccount: '111.03', namaKasBank: 'Kas Operasional Amil', kelompokDana: 'AMIL', saldo: 5000000 },
  { id: 'KB-04', kodeAccount: '112.01', namaKasBank: 'BSI - Rekening Zakat', namaBank: 'Bank Syariah Indonesia', nomorRekening: '7112-9080-01', kelompokDana: 'ZAKAT', saldo: 250000000 },
  { id: 'KB-05', kodeAccount: '112.02', namaKasBank: 'BSI - Rekening Infak & Sedekah', namaBank: 'Bank Syariah Indonesia', nomorRekening: '7112-9080-02', kelompokDana: 'INFAK_SEDEKAH', saldo: 180000000 },
  { id: 'KB-06', kodeAccount: '112.03', namaKasBank: 'BSI - Rekening Operasional Amil', namaBank: 'Bank Syariah Indonesia', nomorRekening: '7112-9080-03', kelompokDana: 'AMIL', saldo: 45000000 },
  { id: 'KB-07', kodeAccount: '112.04', namaKasBank: 'Bank Mandiri - Non Halal', namaBank: 'Bank Mandiri', nomorRekening: '124-00-9988776-5', kelompokDana: 'NONHALAL', saldo: 2500000 }
];

export const INITIAL_MUZAKI: Muzaki[] = [
  { id: 'MZ-001', kodeMuzaki: 'MZ-001', nama: 'H. Bambang Soewito', tipe: 'INDIVIDU', nikNpwz: '3171021205750001', telepon: '081298765432', email: 'bambang@gmail.com', alamat: 'Kebayoran Baru, Jakarta Selatan', kategoriFavorit: 'Zakat Maal', createdAt: '2026-01-10' },
  { id: 'MZ-002', kodeMuzaki: 'MZ-002', nama: 'PT Petro Syariah Mandiri', tipe: 'BADAN', nikNpwz: '01.234.567.8-012.000', telepon: '021-5556677', email: 'csr@petrosyariah.co.id', alamat: 'Gedung Menara Mulia Lt. 12, Jakarta', kategoriFavorit: 'Zakat Perusahaan', createdAt: '2026-01-15' },
  { id: 'MZ-003', kodeMuzaki: 'MZ-003', nama: 'Dr. H. Hikman, M.Sc', tipe: 'INDIVIDU', nikNpwz: '3201091508800003', telepon: '081122334455', email: 'drhikman@gmail.com', alamat: 'Bogor, Jawa Barat', kategoriFavorit: 'Zakat Profesi & Infak', createdAt: '2026-02-01' }
];

export const INITIAL_MUSTAHIK: Mustahik[] = [
  { id: 'MS-001', kodeMustahik: 'MS-001', nama: 'Ibu Maryam (Janda Dhuafa)', asnaf: 'FAKIR', nikNpwz: '3175026504620005', telepon: '085712349988', alamat: 'Kampung Melayu, Jakarta Timur', statusKelayakan: 'SANGAT_LAYAK', createdAt: '2026-01-12' },
  { id: 'MS-002', kodeMustahik: 'MS-002', nama: 'Ahmad Subhan (Pedagang Es)', asnaf: 'MISKIN', nikNpwz: '3175031406850002', telepon: '089677889900', alamat: 'Kramat Jati, Jakarta Timur', statusKelayakan: 'LAYAK', createdAt: '2026-01-20' },
  { id: 'MS-003', kodeMustahik: 'MS-003', nama: 'Ustadz Nur Hidayat (Da\'i Terpencil)', asnaf: 'FISABILILLAH', nikNpwz: '3203011112790004', telepon: '081344556677', alamat: 'Cianjur, Jawa Barat', statusKelayakan: 'SANGAT_LAYAK', createdAt: '2026-02-05' },
  { id: 'MS-004', kodeMustahik: 'MS-004', nama: 'Rahmatulloh (Mahasiswa Dhuafa)', asnaf: 'IBNU_SABIL', nikNpwz: '3174092203020001', telepon: '082199001122', alamat: 'Srengseng Sawah, Jakarta Selatan', statusKelayakan: 'LAYAK', createdAt: '2026-02-10' }
];

export const INITIAL_TRANSAKSI: Transaksi[] = [
  {
    id: 'TRX-20260801-001',
    noTransaksi: 'TRX/2026/08/001',
    tanggal: '2026-08-01',
    tipeTransaksi: 'PENERIMAAN_ZIS',
    kelompokDana: 'ZAKAT',
    asnaf: 'AMIL',
    muzakiId: 'MZ-001',
    muzakiNama: 'H. Bambang Soewito',
    akunKasBankId: 'KB-04',
    akunKasBankNama: 'BSI - Rekening Zakat (112.01)',
    akunLawanId: '411',
    akunLawanNama: 'Penerimaan Zakat Maal Individu (411.01)',
    jumlah: 20000000,
    hakAmilNominal: 2500000, // 12.5% hak amil
    keterangan: 'Penerimaan Zakat Maal Tahunan H. Bambang Soewito',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    statusApproval: 'APPROVED',
    pembuatUser: 'keuangan',
    approverUser: 'pimpinan',
    createdAt: '2026-08-01 09:15:00'
  },
  {
    id: 'TRX-20260802-002',
    noTransaksi: 'TRX/2026/08/002',
    tanggal: '2026-08-02',
    tipeTransaksi: 'PENERIMAAN_ZIS',
    kelompokDana: 'INFAK_SEDEKAH',
    muzakiId: 'MZ-003',
    muzakiNama: 'Dr. H. Hikman, M.Sc',
    akunKasBankId: 'KB-05',
    akunKasBankNama: 'BSI - Rekening Infak & Sedekah (112.02)',
    akunLawanId: '421',
    akunLawanNama: 'Penerimaan Infak / Sedekah Terikat (421.01)',
    jumlah: 10000000,
    hakAmilNominal: 1000000, // 10% hak amil
    keterangan: 'Infak Terikat Program Ambulans Layanan Gratis Dhuafa',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    statusApproval: 'APPROVED',
    pembuatUser: 'keuangan',
    approverUser: 'pimpinan',
    createdAt: '2026-08-02 10:30:00'
  },
  {
    id: 'TRX-20260802-003',
    noTransaksi: 'TRX/2026/08/003',
    tanggal: '2026-08-02',
    tipeTransaksi: 'PENYALURAN_MUSTAHIK',
    kelompokDana: 'ZAKAT',
    asnaf: 'FAKIR',
    mustahikId: 'MS-001',
    mustahikNama: 'Ibu Maryam (Janda Dhuafa)',
    akunKasBankId: 'KB-04',
    akunKasBankNama: 'BSI - Rekening Zakat (112.01)',
    akunLawanId: '511',
    akunLawanNama: 'Penyaluran Zakat - Asnaf Fakir (511.01)',
    jumlah: 3500000,
    keterangan: 'Santunan Biaya Hidup & Sembako Bulanan Ibu Maryam',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    statusApproval: 'APPROVED',
    pembuatUser: 'keuangan',
    approverUser: 'pimpinan',
    createdAt: '2026-08-02 14:00:00'
  },
  {
    id: 'TRX-20260803-004',
    noTransaksi: 'TRX/2026/08/004',
    tanggal: '2026-08-03',
    tipeTransaksi: 'OPERASIONAL_AMIL',
    kelompokDana: 'AMIL',
    akunKasBankId: 'KB-06',
    akunKasBankNama: 'BSI - Rekening Operasional Amil (112.03)',
    akunLawanId: '531',
    akunLawanNama: 'Beban Gaji & Hak Honorarium Amil (531.01)',
    jumlah: 12500000,
    keterangan: 'Pembayaran Honorarium Amil Pelaksana Bulan Agustus',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    statusApproval: 'APPROVED',
    pembuatUser: 'keuangan',
    approverUser: 'pimpinan',
    createdAt: '2026-08-03 11:20:00'
  }
];

export const INITIAL_JURNAL: Jurnal[] = [
  {
    id: 'JRN-20260801-001',
    noJurnal: 'JRN/2026/08/001',
    noTransaksiRef: 'TRX/2026/08/001',
    tanggal: '2026-08-01',
    keterangan: 'Penerimaan Zakat Maal H. Bambang Soewito & Alokasi Hak Amil (12.5%)',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    totalDebit: 20000000,
    totalKredit: 20000000,
    isBalanced: true,
    createdBy: 'keuangan',
    createdAt: '2026-08-01 09:15:00',
    details: [
      { id: 'JD-101', jurnalId: 'JRN-20260801-001', akunId: '121', kodeAkun: '112.01', namaAkun: 'Bank Syariah - Rekening Zakat', debit: 20000000, kredit: 0, keterangan: 'Debet Kas Bank Zakat' },
      { id: 'JD-102', jurnalId: 'JRN-20260801-001', akunId: '411', kodeAkun: '411.01', namaAkun: 'Penerimaan Zakat Maal Individu', debit: 0, kredit: 17500000, keterangan: 'Net Zakat Hak Mustahik (87.5%)' },
      { id: 'JD-103', jurnalId: 'JRN-20260801-001', akunId: '431', kodeAkun: '431.01', namaAkun: 'Hak Amil dari Dana Zakat', debit: 0, kredit: 2500000, keterangan: 'Hak Amil (12.5%)' }
    ]
  },
  {
    id: 'JRN-20260802-002',
    noJurnal: 'JRN/2026/08/002',
    noTransaksiRef: 'TRX/2026/08/002',
    tanggal: '2026-08-02',
    keterangan: 'Penerimaan Infak Terikat Program Ambulans Dhuafa',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    totalDebit: 10000000,
    totalKredit: 10000000,
    isBalanced: true,
    createdBy: 'keuangan',
    createdAt: '2026-08-02 10:30:00',
    details: [
      { id: 'JD-201', jurnalId: 'JRN-20260802-002', akunId: '122', kodeAkun: '112.02', namaAkun: 'Bank Syariah - Rekening Infak', debit: 10000000, kredit: 0, keterangan: 'Debet Kas Bank Infak' },
      { id: 'JD-202', jurnalId: 'JRN-20260802-002', akunId: '421', kodeAkun: '421.01', namaAkun: 'Penerimaan Infak / Sedekah Terikat', debit: 0, kredit: 9000000, keterangan: 'Penerimaan Infak Terikat (90%)' },
      { id: 'JD-203', jurnalId: 'JRN-20260802-002', akunId: '432', kodeAkun: '432.01', namaAkun: 'Hak Amil dari Dana Infak / Sedekah', debit: 0, kredit: 1000000, keterangan: 'Hak Amil Infak (10%)' }
    ]
  },
  {
    id: 'JRN-20260802-003',
    noJurnal: 'JRN/2026/08/003',
    noTransaksiRef: 'TRX/2026/08/003',
    tanggal: '2026-08-02',
    keterangan: 'Penyaluran Zakat Asnaf Fakir - Ibu Maryam',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    totalDebit: 3500000,
    totalKredit: 3500000,
    isBalanced: true,
    createdBy: 'keuangan',
    createdAt: '2026-08-02 14:00:00',
    details: [
      { id: 'JD-301', jurnalId: 'JRN-20260802-003', akunId: '511', kodeAkun: '511.01', namaAkun: 'Penyaluran Zakat - Asnaf Fakir', debit: 3500000, kredit: 0, keterangan: 'Penyaluran Zakat Fakir' },
      { id: 'JD-302', jurnalId: 'JRN-20260802-003', akunId: '121', kodeAkun: '112.01', namaAkun: 'Bank Syariah - Rekening Zakat', debit: 0, kredit: 3500000, keterangan: 'Kredit Rekening Zakat' }
    ]
  },
  {
    id: 'JRN-20260803-004',
    noJurnal: 'JRN/2026/08/004',
    noTransaksiRef: 'TRX/2026/08/004',
    tanggal: '2026-08-03',
    keterangan: 'Pembayaran Honorarium Amil Pelaksana Bulan Agustus',
    cabangId: 'CB-01',
    tahunBukuId: 'TB-2026',
    totalDebit: 12500000,
    totalKredit: 12500000,
    isBalanced: true,
    createdBy: 'keuangan',
    createdAt: '2026-08-03 11:20:00',
    details: [
      { id: 'JD-401', jurnalId: 'JRN-20260803-004', akunId: '531', kodeAkun: '531.01', namaAkun: 'Beban Gaji & Hak Honorarium Amil', debit: 12500000, kredit: 0, keterangan: 'Beban Gaji Amil' },
      { id: 'JD-402', jurnalId: 'JRN-20260803-004', akunId: '123', kodeAkun: '112.03', namaAkun: 'Bank Syariah - Rekening Amil', debit: 0, kredit: 12500000, keterangan: 'Kredit Rekening Amil' }
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'LOG-001', timestamp: '2026-08-01 09:15:05', username: 'keuangan', role: 'KEUANGAN', aksi: 'TAMBAH_TRANSAKSI', entitas: 'TRANSAKSI', detail: 'Membuat transaksi penerimaan Zakat Maal H. Bambang Soewito Rp 20.000.000', ipAddress: '127.0.0.1' },
  { id: 'LOG-002', timestamp: '2026-08-01 09:20:12', username: 'pimpinan', role: 'PIMPINAN', aksi: 'APPROVAL_TRANSAKSI', entitas: 'TRANSAKSI', detail: 'Menyetujui transaksi TRX/2026/08/001 & posting jurnal otomatis', ipAddress: '127.0.0.1' },
  { id: 'LOG-003', timestamp: '2026-08-02 10:30:10', username: 'keuangan', role: 'KEUANGAN', aksi: 'TAMBAH_TRANSAKSI', entitas: 'TRANSAKSI', detail: 'Membuat transaksi penerimaan Infak Terikat Rp 10.000.000', ipAddress: '127.0.0.1' },
  { id: 'LOG-004', timestamp: '2026-08-03 18:48:00', username: 'superadmin', role: 'SUPER_ADMIN', aksi: 'LOGIN', entitas: 'USER', detail: 'Super Admin login ke Sistem Informasi Akuntansi Zakat PSAK 409', ipAddress: '127.0.0.1' }
];
