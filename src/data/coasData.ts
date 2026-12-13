import { Akun } from '../types';

export const INITIAL_COA: Akun[] = [
  // 1. ASET (100 - 199)
  // Kas & Bank (110)
  {
    id: '111',
    kodeAkun: '111.01',
    namaAkun: 'Kas Utama Zakat',
    kelompokDana: 'ZAKAT',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 15000000,
    saldoSaatIni: 15000000,
    isKasBank: true,
    deskripsi: 'Kas tunai penerimaan & penyaluran dana zakat'
  },
  {
    id: '112',
    kodeAkun: '111.02',
    namaAkun: 'Kas Utama Infak & Sedekah',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 10000000,
    saldoSaatIni: 10000000,
    isKasBank: true,
    deskripsi: 'Kas tunai penerimaan & penyaluran dana infak/sedekah'
  },
  {
    id: '113',
    kodeAkun: '111.03',
    namaAkun: 'Kas Operasional Amil',
    kelompokDana: 'AMIL',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 5000000,
    saldoSaatIni: 5000000,
    isKasBank: true,
    deskripsi: 'Kas tunai operasional amil BAZNAS'
  },
  {
    id: '121',
    kodeAkun: '112.01',
    namaAkun: 'Bank Syariah - Rekening Zakat',
    kelompokDana: 'ZAKAT',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 250000000,
    saldoSaatIni: 250000000,
    isKasBank: true,
    deskripsi: 'Bank Syariah Mandiri / BSI Rekening khusus Zakat'
  },
  {
    id: '122',
    kodeAkun: '112.02',
    namaAkun: 'Bank Syariah - Rekening Infak',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 180000000,
    saldoSaatIni: 180000000,
    isKasBank: true,
    deskripsi: 'Bank Syariah Rekening khusus Infak & Sedekah'
  },
  {
    id: '123',
    kodeAkun: '112.03',
    namaAkun: 'Bank Syariah - Rekening Amil',
    kelompokDana: 'AMIL',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 45000000,
    saldoSaatIni: 45000000,
    isKasBank: true,
    deskripsi: 'Bank Syariah Rekening khusus Operasional Amil'
  },
  {
    id: '124',
    kodeAkun: '112.04',
    namaAkun: 'Bank Conventional - Rekening Non-Halal',
    kelompokDana: 'NONHALAL',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 2500000,
    saldoSaatIni: 2500000,
    isKasBank: true,
    deskripsi: 'Bank penampung pendapatan jasa giro / bunga non-halal'
  },
  // Piutang & Persediaan (130-140)
  {
    id: '131',
    kodeAkun: '131.01',
    namaAkun: 'Piutang Penyaluran Mustahik',
    kelompokDana: 'ZAKAT',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Uang muka penyaluran zakat bergulir'
  },
  {
    id: '132',
    kodeAkun: '141.01',
    namaAkun: 'Persediaan Logistik Bencana',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'ASET_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 12000000,
    saldoSaatIni: 12000000,
    deskripsi: 'Sembako & peralatan bantuan bencana belum disalurkan'
  },
  // Aset Non-Lancar & Aset Kelolaan (150-190)
  {
    id: '151',
    kodeAkun: '151.01',
    namaAkun: 'Aset Kelolaan - Rumah Sehat BAZNAS',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'ASET_NON_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 350000000,
    saldoSaatIni: 350000000,
    deskripsi: 'Gedung & fasilitas kesehatan gratis untuk mustahik'
  },
  {
    id: '152',
    kodeAkun: '151.02',
    namaAkun: 'Aset Kelolaan - Mobil Ambulans Mustahik',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'ASET_NON_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 120000000,
    saldoSaatIni: 120000000,
    deskripsi: 'Kendaraan operasional layanan darurat kesehatan'
  },
  {
    id: '161',
    kodeAkun: '161.01',
    namaAkun: 'Aset Tetap Kantor Amil',
    kelompokDana: 'AMIL',
    kategori: 'ASET_NON_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'DEBIT',
    saldoAwal: 85000000,
    saldoSaatIni: 85000000,
    deskripsi: 'Komputer, meja, dan inventaris kantor amil'
  },
  {
    id: '162',
    kodeAkun: '169.01',
    namaAkun: 'Akumulasi Penyusutan Aset Amil',
    kelompokDana: 'AMIL',
    kategori: 'ASET_NON_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 15000000,
    saldoSaatIni: 15000000,
    deskripsi: 'Penyusutan aset inventaris kantor amil'
  },

  // 2. KEWAJIBAN (200 - 299)
  {
    id: '211',
    kodeAkun: '211.01',
    namaAkun: 'Utang Penyaluran Beasiswa Mustahik',
    kelompokDana: 'ZAKAT',
    kategori: 'KEWAJIBAN_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 15000000,
    saldoSaatIni: 15000000,
    deskripsi: 'Komitmen beasiswa yang belum ditransfer ke kampus/mustahik'
  },
  {
    id: '212',
    kodeAkun: '212.01',
    namaAkun: 'Utang Operasional Amil',
    kelompokDana: 'AMIL',
    kategori: 'KEWAJIBAN_LANCAR',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 4500000,
    saldoSaatIni: 4500000,
    deskripsi: 'Tagihan listrik & internet kantor amil bulan berjalan'
  },

  // 3. SALDO DANA (300 - 399) - EQUITY/FUND BALANCE
  {
    id: '311',
    kodeAkun: '311.01',
    namaAkun: 'Saldo Dana Zakat',
    kelompokDana: 'ZAKAT',
    kategori: 'SALDO_DANA',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 250000000,
    saldoSaatIni: 250000000,
    deskripsi: 'Akumulasi saldo bersih dana zakat yang belum disalurkan'
  },
  {
    id: '321',
    kodeAkun: '321.01',
    namaAkun: 'Saldo Dana Infak & Sedekah Terikat',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'SALDO_DANA',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 470000000,
    saldoSaatIni: 470000000,
    deskripsi: 'Saldo dana infak yang diperuntukkan untuk program spesifik'
  },
  {
    id: '322',
    kodeAkun: '322.01',
    namaAkun: 'Saldo Dana Infak & Sedekah Tidak Terikat',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'SALDO_DANA',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 20000000,
    saldoSaatIni: 20000000,
    deskripsi: 'Saldo dana infak bebas untuk kemanusiaan/umum'
  },
  {
    id: '331',
    kodeAkun: '331.01',
    namaAkun: 'Saldo Dana Amil',
    kelompokDana: 'AMIL',
    kategori: 'SALDO_DANA',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 115500000,
    saldoSaatIni: 115500000,
    deskripsi: 'Saldo akumulasi dana operasional amil'
  },
  {
    id: '341',
    kodeAkun: '341.01',
    namaAkun: 'Saldo Dana Non-Halal',
    kelompokDana: 'NONHALAL',
    kategori: 'SALDO_DANA',
    posisiLaporan: 'NERACA',
    posisiNormal: 'KREDIT',
    saldoAwal: 2500000,
    saldoSaatIni: 2500000,
    deskripsi: 'Saldo penampung dana penerimaan non-halal'
  },

  // 4. PENERIMAAN / REVENUE (400 - 499)
  // Penerimaan Zakat (410)
  {
    id: '411',
    kodeAkun: '411.01',
    namaAkun: 'Penerimaan Zakat Maal Individu',
    kelompokDana: 'ZAKAT',
    kategori: 'PENERIMAAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Zakat penghasilan, simpanan, emas, perdagangan perorangan'
  },
  {
    id: '412',
    kodeAkun: '411.02',
    namaAkun: 'Penerimaan Zakat Maal Badan / Perusahaan',
    kelompokDana: 'ZAKAT',
    kategori: 'PENERIMAAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Zakat perusahaan, BUMN, lembaga swasta'
  },
  {
    id: '413',
    kodeAkun: '412.01',
    namaAkun: 'Penerimaan Zakat Fitrah',
    kelompokDana: 'ZAKAT',
    kategori: 'PENERIMAAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Penerimaan zakat fitrah dalam bentuk uang / beras'
  },
  // Penerimaan Infak (420)
  {
    id: '421',
    kodeAkun: '421.01',
    namaAkun: 'Penerimaan Infak / Sedekah Terikat',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'PENERIMAAN_INFAK',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Infak untuk bencana, ambulans, beasiswa, masjid'
  },
  {
    id: '422',
    kodeAkun: '422.01',
    namaAkun: 'Penerimaan Infak / Sedekah Tidak Terikat',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'PENERIMAAN_INFAK',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Infak umum kotak kasir, QRIS, sedekah subuh'
  },
  // Penerimaan Amil (430)
  {
    id: '431',
    kodeAkun: '431.01',
    namaAkun: 'Hak Amil dari Dana Zakat',
    kelompokDana: 'AMIL',
    kategori: 'PENERIMAAN_AMIL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Transfer persentase hak amil atas penerimaan zakat (Maks 12.5%)'
  },
  {
    id: '432',
    kodeAkun: '432.01',
    namaAkun: 'Hak Amil dari Dana Infak / Sedekah',
    kelompokDana: 'AMIL',
    kategori: 'PENERIMAAN_AMIL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Transfer persentase hak amil atas infak/sedekah (Maks 20%)'
  },
  {
    id: '433',
    kodeAkun: '433.01',
    namaAkun: 'Penerimaan Langsung Operasional Amil',
    kelompokDana: 'AMIL',
    kategori: 'PENERIMAAN_AMIL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Hibah pemerintah / APBD / bagi hasil untuk amil'
  },
  // Penerimaan Non-Halal (440)
  {
    id: '441',
    kodeAkun: '441.01',
    namaAkun: 'Penerimaan Jasa Giro / Bunga Non-Halal',
    kelompokDana: 'NONHALAL',
    kategori: 'PENERIMAAN_NONHALAL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'KREDIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Bunga konvensional / denda bunga bank'
  },

  // 5. PENYALURAN & BEBAN / EXPENSES (500 - 599)
  // Penyaluran Zakat per Asnaf (510)
  {
    id: '511',
    kodeAkun: '511.01',
    namaAkun: 'Penyaluran Zakat - Asnaf Fakir',
    kelompokDana: 'ZAKAT',
    kategori: 'PENYALURAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Santunan hidup, sembako rutin fakir'
  },
  {
    id: '512',
    kodeAkun: '511.02',
    namaAkun: 'Penyaluran Zakat - Asnaf Miskin',
    kelompokDana: 'ZAKAT',
    kategori: 'PENYALURAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Bantuan modal usaha mikro, modal pedagang kecil'
  },
  {
    id: '513',
    kodeAkun: '511.03',
    namaAkun: 'Penyaluran Zakat - Asnaf Muallaf',
    kelompokDana: 'ZAKAT',
    kategori: 'PENYALURAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Pembinaan aqidah, bantuan penguatan ekonomi muallaf'
  },
  {
    id: '514',
    kodeAkun: '511.04',
    namaAkun: 'Penyaluran Zakat - Asnaf Riqab',
    kelompokDana: 'ZAKAT',
    kategori: 'PENYALURAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Pembebasan jeratan eksploitasi/human trafficking'
  },
  {
    id: '515',
    kodeAkun: '511.05',
    namaAkun: 'Penyaluran Zakat - Asnaf Gharim',
    kelompokDana: 'ZAKAT',
    kategori: 'PENYALURAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Bantuan pelunasan utang dasar pengobatan/kebutuhan darurat'
  },
  {
    id: '516',
    kodeAkun: '511.06',
    namaAkun: 'Penyaluran Zakat - Asnaf Fisabilillah',
    kelompokDana: 'ZAKAT',
    kategori: 'PENYALURAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Dakwah, insentif guru ngaji, da\'i daerah terpencil'
  },
  {
    id: '517',
    kodeAkun: '511.07',
    namaAkun: 'Penyaluran Zakat - Asnaf Ibnu Sabil',
    kelompokDana: 'ZAKAT',
    kategori: 'PENYALURAN_ZAKAT',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Bantuan pemulangan/ongkos musafir kehabisan bekal'
  },
  // Penyaluran Infak (520)
  {
    id: '521',
    kodeAkun: '521.01',
    namaAkun: 'Penyaluran Infak Program Education / Beasiswa',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'PENYALURAN_INFAK',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Beasiswa anak yatim/dhuafa, bantuan SPP sekolah'
  },
  {
    id: '522',
    kodeAkun: '521.02',
    namaAkun: 'Penyaluran Infak Program Health / Layanan Kesehatan',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'PENYALURAN_INFAK',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Operasional Ambulans & Rumah Sehat BAZNAS'
  },
  {
    id: '523',
    kodeAkun: '521.03',
    namaAkun: 'Penyaluran Infak Tanggap Bencana / Kemanusiaan',
    kelompokDana: 'INFAK_SEDEKAH',
    kategori: 'PENYALURAN_INFAK',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Dapur umum, tenda pengungsian, pakaian bencana'
  },
  // Beban Operasional Amil (530)
  {
    id: '531',
    kodeAkun: '531.01',
    namaAkun: 'Beban Gaji & Hak Honorarium Amil',
    kelompokDana: 'AMIL',
    kategori: 'BEBAN_AMIL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Gaji pokok amil pelaksana & tunjangan BPJS'
  },
  {
    id: '532',
    kodeAkun: '531.02',
    namaAkun: 'Beban Operasional Kantor & ATK',
    kelompokDana: 'AMIL',
    kategori: 'BEBAN_AMIL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Listrik, air, internet, kertas, kwitansi, cetak'
  },
  {
    id: '533',
    kodeAkun: '531.03',
    namaAkun: 'Beban Sosialisasi & Edukasi ZIS',
    kelompokDana: 'AMIL',
    kategori: 'BEBAN_AMIL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Spanduk, flyer, iklan dakwah zakat, seminar'
  },
  {
    id: '534',
    kodeAkun: '531.04',
    namaAkun: 'Beban Penyusutan Aset Tetap Amil',
    kelompokDana: 'AMIL',
    kategori: 'BEBAN_AMIL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Penyusutan peralatan kantor amil'
  },
  // Penyaluran Non-Halal (540)
  {
    id: '541',
    kodeAkun: '541.01',
    namaAkun: 'Penyaluran Dana Non-Halal Fasilitas Umum',
    kelompokDana: 'NONHALAL',
    kategori: 'PENYALURAN_NONHALAL',
    posisiLaporan: 'PERUBAHAN_DANA',
    posisiNormal: 'DEBIT',
    saldoAwal: 0,
    saldoSaatIni: 0,
    deskripsi: 'Perbaikan toilet umum, jalan rusak, jembatan publik'
  }
];
