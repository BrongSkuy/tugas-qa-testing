# Pengujian & QA Perangkat Lunak — Portal Booking GOR Permata Badminton Hall

Repositori tugas kelompok mata kuliah **Testing dan Quality Assurance (QA) Perangkat Lunak** (Program Studi Teknik Informatika S1, Universitas Pamulang, 2026).

- **Objek UMKM:** GOR Permata Badminton Hall — https://www.gorpermatabadminton.com/
- **Dosen Pengampu:** Asep Erlan Maulana, S.Kom., M.Kom
- **Kelas / Shift:** 07TPLE001 / Reguler C
- **Fokus Metode:** Black Box Testing (*Equivalence Partitioning*, *Boundary Value Analysis*, *Use Case Testing*) — 1 Jalur Manual (**Google Chrome**) + 1 Jalur Otomatis (**Cypress**)
- **Acuan Standar ISO:**
  1. [ISO/IEC/IEEE 29119-5:2024](01-standar-ieee-iso/pdf-standar/iso-iec-ieee-29119-5-2024_compress.pdf) (*Keyword-Driven Testing*)
  2. [ISO/IEC 40500:2025](01-standar-ieee-iso/pdf-standar/W3C_WCAG_2.2_Accessibility_2023_ISO_40500_2025.pdf) (*W3C WCAG 2.2 — Input Assistance 3.3.1–3.3.3*)

---

## Tautan Dokumen & Berkas Utama

| Berkas / Folder | Keterangan | Tautan |
| :--- | :--- | :--- |
| **Laporan Dokumentasi QA Utama** | Berisi Cover, Timeline 12 Hari, & Bab I s.d. Bab IV (36 screenshot asli) | [Dokumentasi_Pengujian_QA_GOR_Permata.docx](05-laporan-akhir/Dokumentasi_Pengujian_QA_GOR_Permata.docx) |
| **Bukti Pengujian Manual** | 36 file screenshot asli Google Chrome (`TCM-01` s.d. `TCM-14`) | [03-hasil-pengujian/manual-testing/](03-hasil-pengujian/manual-testing/) |
| **Proyek Otomatisasi Cypress** | Setup awal Cypress (`package.json` & `package-lock.json`) | [03-hasil-pengujian/cypress-automation/](03-hasil-pengujian/cypress-automation/) |
| **Standar Acuan ISO** | PDF resmi ISO/IEC/IEEE 29119-5:2024 & ISO/IEC 40500:2025 | [01-standar-ieee-iso/pdf-standar/](01-standar-ieee-iso/pdf-standar/) |
| **Materi Perkuliahan** | Slide Pertemuan 1 s.d. 7 | [00-materi-perkuliahan/](00-materi-perkuliahan/) |

---

## Anggota Kelompok QA

| No | Nama Lengkap | NIM | Peran / Tugas |
| :-: | :--- | :---: | :--- |
| 1 | Muhammad Faiz Rabbani | 231011402539 | Tester / Eksekusi Pengujian (Manual & Cypress) |
| 2 | Robi Farhan Anshori | 231011401468 | Dokumentasi & Penyusunan Laporan |
| 3 | Dzikri Attariq Samayaki | 221011401148 | Perancangan Kasus Uji (Test Design) |
| 4 | Nurlaelasari | 231011403531 | Analisis Kebutuhan & Hasil Pengujian |

---

## Struktur Repositori

```text
tugas-qa-testing/
├── 00-materi-perkuliahan/               # Slide materi perkuliahan Pertemuan 1–7
├── 01-standar-ieee-iso/
│   └── pdf-standar/                     # 2 file PDF resmi ISO 29119-5:2024 & ISO 40500:2025
├── 02-perencanaan-dan-desain-uji/       # Folder arsip desain uji tambahan (rencana & test case utama di Bab III laporan)
├── 03-hasil-pengujian/
│   ├── manual-testing/                  # 36 screenshot asli hasil uji manual Google Chrome (TCM-01 s.d. TCM-14)
│   └── cypress-automation/              # Setup proyek Cypress (package.json & package-lock.json; skrip disusun di Hari 4–5)
├── 04-wawancara-praktisi-qa/            # Folder bukti & transkrip wawancara praktisi QA (Hari 11)
└── 05-laporan-akhir/
    └── Dokumentasi_Pengujian_QA_GOR_Permata.docx  # Laporan utama QA (saat ini terisi Bab I s.d. Bab IV)
```

---

## Status Progres Saat Ini (Hari 1 s.d. Hari 3)

| Tahap | Ringkasan Aktivitas | Status |
| :--- | :--- | :---: |
| **Hari 1 (28 Nov)** | Reset struktur proyek, penentuan 3 teknik Black Box & 2 standar ISO, kerangka dokumen & Bab II | Selesai |
| **Hari 2 (29 Nov)** | Eksplorasi awal aman situs GOR Permata, profil UMKM (Bab I), Test Plan & 30 Test Case (Bab III) | Selesai |
| **Hari 3 (30 Nov)** | Eksekusi 14 kasus uji manual Google Chrome (`TCM-01` s.d. `TCM-14`), 36 screenshot asli, instalasi Cypress, & Bab IV | Selesai |
| **Hari 4–12 (1–9 Des)** | Otomatisasi Cypress (`TCA-01` s.d. `TCA-16`), Defect Report, Lighthouse, evaluasi ISO, jurnal SINTA, wawancara praktisi QA, & finalisasi PDF/README | Berikutnya |

### Ringkasan Hasil Pengujian Manual (Google Chrome)
- **Total Kasus Uji:** 14 (`TCM-01` s.d. `TCM-14`) — sesuai standar status **ISO/IEC/IEEE 29119-5:2024**:
  - **12 Pass:** `TCM-01`, `TCM-02`, `TCM-03`, `TCM-05`, `TCM-06`, `TCM-07`, `TCM-08`, `TCM-10`, `TCM-11`, `TCM-12`, `TCM-13`, `TCM-14`
  - **2 Fail:** `TCM-04` *(tombol "Ambil slot ini" di beranda tidak otomatis membuka pop-up booking)* dan `TCM-09` *(tanggal lampau dan jam hari ini yang sudah lewat masih bisa diklik `+`)*
- **Catatan & Temuan Kontrol Lainnya:** Petunjuk batas 10–13 digit dan tutup `00:00` belum tercantum di modal (`TCM-05`), pemesanan langsung mengunci jadwal tanpa OTP & tanpa tombol batal (`TCM-06`), serta pesan error kolom kosong belum menunjuk kolom spesifik (`TCM-07`).

> *Catatan: `README.md` ini adalah versi progres Hari 1–3 dan akan diperbarui kembali saat finalisasi proyek pada Hari 12.*
