// ============================================================
// DATA DUMMY BAHAN AJAR - UNIVERSITAS TERBUKA
// dataBahanAjar.js
// ============================================================

const upbjjList = [
  { kode: "UT-PUSAT", nama: "UT Pusat (Tangerang Selatan)", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-01", nama: "UPBJJ Banda Aceh", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-02", nama: "UPBJJ Medan", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-03", nama: "UPBJJ Padang", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-04", nama: "UPBJJ Pekanbaru", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-05", nama: "UPBJJ Palembang", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-06", nama: "UPBJJ Bengkulu", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-07", nama: "UPBJJ Lampung", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-08", nama: "UPBJJ Jakarta", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-09", nama: "UPBJJ Bogor", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-10", nama: "UPBJJ Bandung", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-11", nama: "UPBJJ Purwokerto", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-12", nama: "UPBJJ Semarang", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-13", nama: "UPBJJ Yogyakarta", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-14", nama: "UPBJJ Surabaya", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-15", nama: "UPBJJ Malang", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-16", nama: "UPBJJ Denpasar", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-17", nama: "UPBJJ Pontianak", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-18", nama: "UPBJJ Palangkaraya", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-19", nama: "UPBJJ Banjarmasin", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-20", nama: "UPBJJ Samarinda", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-21", nama: "UPBJJ Makassar", ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-22", nama: "UPBJJ Palu", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-23", nama: "UPBJJ Kendari", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-24", nama: "UPBJJ Manado", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-25", nama: "UPBJJ Ambon", ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-26", nama: "UPBJJ Jayapura", ekspedisi: ["JNE Regular"] },
];

const kategoriList = ["Ilmu Sosial & Politik", "Ekonomi", "Teknik", "MIPA", "Hukum", "Pendidikan", "Kesehatan", "Agribisnis"];

const stokBahanAjar = [
  { id: 1, kode: "ADBI4201", judul: "Administrasi Bisnis", kategori: "Ilmu Sosial & Politik", upbjj: "UPBJJ-08", lokasiRak: "R1-A01", qty: 45, safety: 20, harga: 65000, catatanHTML: "Edisi Revisi 2023" },
  { id: 2, kode: "ADPU4230", judul: "Administrasi Perkantoran", kategori: "Ilmu Sosial & Politik", upbjj: "UPBJJ-08", lokasiRak: "R1-A02", qty: 8, safety: 15, harga: 72000, catatanHTML: "Stok <b>menipis</b>, segera re-order" },
  { id: 3, kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "Ekonomi", upbjj: "UPBJJ-08", lokasiRak: "R2-B01", qty: 0, safety: 10, harga: 80000, catatanHTML: "<span style='color:red'>HABIS</span> - tunggu droping pusat" },
  { id: 4, kode: "EKMA4116", judul: "Manajemen", kategori: "Ekonomi", upbjj: "UPBJJ-10", lokasiRak: "R2-B02", qty: 30, safety: 25, harga: 75000, catatanHTML: "Tersedia cukup" },
  { id: 5, kode: "ISIP4110", judul: "Pengantar Ilmu Komunikasi", kategori: "Ilmu Sosial & Politik", upbjj: "UPBJJ-10", lokasiRak: "R1-C01", qty: 12, safety: 20, harga: 68000, catatanHTML: "Perlu re-order segera" },
  { id: 6, kode: "ISIP4111", judul: "Asas-asas Manajemen", kategori: "Ilmu Sosial & Politik", upbjj: "UPBJJ-13", lokasiRak: "R1-C02", qty: 55, safety: 30, harga: 70000, catatanHTML: "Stok aman" },
  { id: 7, kode: "HKUM4101", judul: "Pengantar Ilmu Hukum", kategori: "Hukum", upbjj: "UPBJJ-13", lokasiRak: "R3-D01", qty: 0, safety: 15, harga: 85000, catatanHTML: "<b>Kosong</b> - proses pengadaan" },
  { id: 8, kode: "HKUM4201", judul: "Hukum Pidana", kategori: "Hukum", upbjj: "UPBJJ-14", lokasiRak: "R3-D02", qty: 18, safety: 20, harga: 88000, catatanHTML: "Segera tambah stok" },
  { id: 9, kode: "MMPI5201", judul: "Statistika Pendidikan", kategori: "MIPA", upbjj: "UPBJJ-14", lokasiRak: "R4-E01", qty: 40, safety: 20, harga: 78000, catatanHTML: "Kondisi baik" },
  { id: 10, kode: "PDGK4101", judul: "Keterampilan Berbahasa Indonesia", kategori: "Pendidikan", upbjj: "UPBJJ-09", lokasiRak: "R5-F01", qty: 5, safety: 25, harga: 60000, catatanHTML: "Butuh re-order" },
  { id: 11, kode: "PDGK4201", judul: "Pembelajaran PKn di SD", kategori: "Pendidikan", upbjj: "UPBJJ-09", lokasiRak: "R5-F02", qty: 62, safety: 30, harga: 63000, catatanHTML: "Stok aman" },
  { id: 12, kode: "EKST4201", judul: "Statistika Ekonomi", kategori: "Ekonomi", upbjj: "UPBJJ-02", lokasiRak: "R2-G01", qty: 0, safety: 12, harga: 74000, catatanHTML: "<span style='color:red'>Kosong</span>" },
  { id: 13, kode: "AGBP4101", judul: "Dasar Agribisnis", kategori: "Agribisnis", upbjj: "UPBJJ-02", lokasiRak: "R6-H01", qty: 22, safety: 18, harga: 69000, catatanHTML: "Cukup tersedia" },
  { id: 14, kode: "KESM4201", judul: "Manajemen Puskesmas", kategori: "Kesehatan", upbjj: "UPBJJ-21", lokasiRak: "R7-I01", qty: 3, safety: 10, harga: 82000, catatanHTML: "Kritis, perlu segera re-order" },
  { id: 15, kode: "TEKN4101", judul: "Sistem Digital", kategori: "Teknik", upbjj: "UPBJJ-21", lokasiRak: "R8-J01", qty: 35, safety: 20, harga: 90000, catatanHTML: "Stok mencukupi" },
  { id: 16, kode: "TEKN4201", judul: "Elektronika", kategori: "Teknik", upbjj: "UPBJJ-17", lokasiRak: "R8-J02", qty: 7, safety: 15, harga: 92000, catatanHTML: "Perlu re-order" },
  { id: 17, kode: "MIPA4101", judul: "Kalkulus 1", kategori: "MIPA", upbjj: "UPBJJ-17", lokasiRak: "R4-K01", qty: 50, safety: 25, harga: 76000, catatanHTML: "Stok aman" },
  { id: 18, kode: "ADPU4331", judul: "Administrasi Pemerintahan Daerah", kategori: "Ilmu Sosial & Politik", upbjj: "UPBJJ-05", lokasiRak: "R1-L01", qty: 0, safety: 20, harga: 71000, catatanHTML: "Kosong - proses drop" },
  { id: 19, kode: "EKMA4368", judul: "Perilaku Konsumen", kategori: "Ekonomi", upbjj: "UPBJJ-05", lokasiRak: "R2-L02", qty: 28, safety: 15, harga: 77000, catatanHTML: "Tersedia" },
  { id: 20, kode: "PDGK4301", judul: "Evaluasi Pembelajaran SD", kategori: "Pendidikan", upbjj: "UPBJJ-12", lokasiRak: "R5-M01", qty: 14, safety: 20, harga: 65000, catatanHTML: "Stok menipis" },
];

const paket = [
  {
    kode: "PKT-ADBI-01",
    nama: "Paket Administrasi Bisnis Semester 1",
    harga: 320000,
    isi: [
      { kode: "ADBI4201", judul: "Administrasi Bisnis" },
      { kode: "ISIP4110", judul: "Pengantar Ilmu Komunikasi" },
      { kode: "ISIP4111", judul: "Asas-asas Manajemen" },
      { kode: "EKMA4115", judul: "Pengantar Akuntansi" },
    ]
  },
  {
    kode: "PKT-HKUM-01",
    nama: "Paket Hukum Semester 1",
    harga: 350000,
    isi: [
      { kode: "HKUM4101", judul: "Pengantar Ilmu Hukum" },
      { kode: "HKUM4201", judul: "Hukum Pidana" },
      { kode: "ISIP4110", judul: "Pengantar Ilmu Komunikasi" },
      { kode: "ADPU4230", judul: "Administrasi Perkantoran" },
    ]
  },
  {
    kode: "PKT-EKMA-01",
    nama: "Paket Manajemen Semester 1",
    harga: 380000,
    isi: [
      { kode: "EKMA4115", judul: "Pengantar Akuntansi" },
      { kode: "EKMA4116", judul: "Manajemen" },
      { kode: "EKMA4368", judul: "Perilaku Konsumen" },
      { kode: "EKST4201", judul: "Statistika Ekonomi" },
    ]
  },
  {
    kode: "PKT-TEKN-01",
    nama: "Paket Teknik Semester 1",
    harga: 420000,
    isi: [
      { kode: "TEKN4101", judul: "Sistem Digital" },
      { kode: "TEKN4201", judul: "Elektronika" },
      { kode: "MIPA4101", judul: "Kalkulus 1" },
      { kode: "MMPI5201", judul: "Statistika Pendidikan" },
    ]
  },
  {
    kode: "PKT-PDGK-01",
    nama: "Paket Pendidikan SD Semester 1",
    harga: 290000,
    isi: [
      { kode: "PDGK4101", judul: "Keterampilan Berbahasa Indonesia" },
      { kode: "PDGK4201", judul: "Pembelajaran PKn di SD" },
      { kode: "PDGK4301", judul: "Evaluasi Pembelajaran SD" },
      { kode: "ISIP4111", judul: "Asas-asas Manajemen" },
    ]
  },
  {
    kode: "PKT-AGRO-01",
    nama: "Paket Agribisnis Semester 1",
    harga: 310000,
    isi: [
      { kode: "AGBP4101", judul: "Dasar Agribisnis" },
      { kode: "EKMA4115", judul: "Pengantar Akuntansi" },
      { kode: "ISIP4110", judul: "Pengantar Ilmu Komunikasi" },
    ]
  },
];
