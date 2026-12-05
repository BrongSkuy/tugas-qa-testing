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

## Tautan Dokumen & Berkas Utama.

| Berkas / Folder | Keterangan | Tautan |
| :--- | :--- | :--- |
| **Laporan Dokumentasi QA Utama** | Berisi Cover, Timeline 12 Hari, & draf final Bab I s.d. Bab VI.1 (64 gambar: 1 diagram & 63 screenshot asli) | [Dokumentasi_Pengujian_QA_GOR_Permata.docx](05-laporan-akhir/Dokumentasi_Pengujian_QA_GOR_Permata.docx) |
| **Diagram Alur Pengujian (*Testing Flow*)** | Flowchart monokrom standar alur kerja QA Manual & Cypress (`Gambar 3.1`) | [diagram_testing_flow_gor_permata.png](02-perencanaan-dan-desain-uji/diagram_testing_flow_gor_permata.png) |
| **Bukti Pengujian Manual** | 36 file screenshot asli Google Chrome (`TCM-01` s.d. `TCM-14`) | [03-hasil-pengujian/manual-testing/](03-hasil-pengujian/manual-testing/) |
| **Proyek Otomatisasi Cypress** | Konfigurasi, `fixtures/bookingData.json`, `support/commands.js` (`cy.intercept`), Spec 1 (`TCA-01`–`TCA-08`), & Spec 2 (`TCA-09`–`TCA-16`) | [03-hasil-pengujian/cypress-automation/](03-hasil-pengujian/cypress-automation/) |
| **Bukti Setup & Run Cypress** | 27 file screenshot instalasi, struktur folder, cek alamat kirim form, hasil Spec 1–2, & verifikasi ulang (`CY-01` s.d. `CY-26`) | [03-hasil-pengujian/cypress-evidence/](03-hasil-pengujian/cypress-evidence/) |
| **Standar Acuan ISO** | PDF resmi ISO/IEC/IEEE 29119-5:2024 & ISO/IEC 40500:2025 | [01-standar-ieee-iso/pdf-standar/](01-standar-ieee-iso/pdf-standar/) |
| **Materi Perkuliahan** | Slide Pertemuan 1 s.d. 7 | [00-materi-perkuliahan/](00-materi-perkuliahan/) |

---

## Anggota Kelompok QA.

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
├── 02-perencanaan-dan-desain-uji/       # Diagram Alur Pengujian QA (diagram_testing_flow_gor_permata.png)
├── 03-hasil-pengujian/
│   ├── manual-testing/                  # 36 screenshot asli hasil uji manual Google Chrome (TCM-01 s.d. TCM-14)
│   ├── cypress-automation/              # Proyek Cypress: config, fixtures JSON, commands ISO 29119-5, Spec 1 & Spec 2
│   └── cypress-evidence/                # 27 screenshot instalasi, struktur folder, cy.intercept, Spec 1–2, & verifikasi ulang
├── 04-wawancara-praktisi-qa/            # Folder bukti & transkrip wawancara praktisi QA (Hari 11)
└── 05-laporan-akhir/
    └── Dokumentasi_Pengujian_QA_GOR_Permata.docx  # Laporan utama QA (draf final Bab I s.d. Bab VI.1)
```

---

## Diagram Alur Pengujian (*Testing Flow*)

Berikut alur kerja pengujian QA kelompok kami dari tahap eksplorasi, perancangan 30 kasus uji, eksekusi paralel Manual (Google Chrome) dan Otomatis (Cypress dengan pengaman `cy.intercept`), verifikasi ulang, hingga penyusunan *Defect Report*, uji performa Lighthouse, evaluasi ISO, dan wawancara praktisi QA:

![Diagram Alur Pengujian QA (Testing Flow) Portal Booking GOR Permata](02-perencanaan-dan-desain-uji/diagram_testing_flow_gor_permata.png)

---

## Status Progres Saat Ini (Hari 1 s.d. Hari 7 — Minggu 1 Selesai)

| Tahap | Ringkasan Aktivitas | Status |
| :--- | :--- | :---: |
| **Hari 1 (28 Nov)** | Reset struktur proyek, penentuan 3 teknik Black Box & 2 standar ISO, kerangka dokumen & Bab II | Selesai |
| **Hari 2 (29 Nov)** | Eksplorasi awal aman situs GOR Permata, profil UMKM (Bab I), Test Plan & 30 Test Case (Bab III) | Selesai |
| **Hari 3 (30 Nov)** | Eksekusi 14 kasus uji manual Google Chrome (`TCM-01` s.d. `TCM-14`), 36 screenshot asli, & Bab IV | Selesai |
| **Hari 4 (1 Des)** | Instalasi Cypress v16.4.0 dari awal, setup `fixtures` JSON & `commands.js` (ISO 29119-5), pengaman `cy.intercept`, Spec 1 (`TCA-01`–`TCA-08`: 7 Pass, 1 Fail `TCA-05`), & Bab V.1 | Selesai |
| **Hari 5 (2 Des)** | Pembuatan & eksekusi Spec 2 (`02-validasi-dan-batas.cy.js`, `TCA-09`–`TCA-16`: 7 Pass, 1 Fail `TCA-14`), bukti `CY-17`–`CY-24`, & Bab V.2 lengkap | Selesai |
| **Hari 6 (3 Des)** | Verifikasi ulang penuh Cypress (`CY-25` & `CY-26`: 14 Pass, 2 Fail konsisten) & penyusunan Bab VI.1 (*Incident / Defect Report*: `DEF-01` s.d. `DEF-07`) | Selesai |
| **Hari 7 (4 Des)** | Tambah Diagram *Testing Flow* hitam-putih (`Gambar 3.1`) di Bab III.1, audit penuh & naturalisasi bahasa, serta finalisasi draf Bab I–VI.1 | Selesai |
| **Hari 8–12 (5–9 Des)** | Uji performa ekstensi Chrome Lighthouse (`Bab VI.2`), evaluasi ISO (`Bab VI.3`), jurnal SINTA (`Bab II.4`), wawancara praktisi QA (`Bab VII`), & finalisasi PDF/README | Berikutnya |

### Ringkasan Hasil Pengujian Manual (Google Chrome)
- **Total Kasus Uji:** 14 (`TCM-01` s.d. `TCM-14`) — sesuai standar status **ISO/IEC/IEEE 29119-5:2024**:
  - **12 Pass:** `TCM-01`, `TCM-02`, `TCM-03`, `TCM-05`, `TCM-06`, `TCM-07`, `TCM-08`, `TCM-10`, `TCM-11`, `TCM-12`, `TCM-13`, `TCM-14`
  - **2 Fail:** `TCM-04` *(tombol "Ambil slot ini" di beranda tidak otomatis membuka pop-up booking)* dan `TCM-09` *(tanggal lampau dan jam hari ini yang sudah lewat masih bisa diklik `+`)*
- **Catatan & Temuan Kontrol Lainnya:** Petunjuk batas 10–13 digit dan tutup `00:00` belum tercantum di modal (`TCM-05`), pemesanan langsung mengunci jadwal tanpa OTP & tanpa tombol batal (`TCM-06`), serta pesan error kolom kosong belum menunjuk kolom spesifik (`TCM-07`).

### Ringkasan Hasil Pengujian Otomatis Cypress (Spec 1 & Spec 2)
- **Total Kasus Uji Otomatis:** 16 (`TCA-01` s.d. `TCA-16`) — selaras penuh dengan uji manual:
  - **Spec 1 (`01-alur-dan-tampilan.cy.js`):** **7 Pass, 1 Fail** (`TCA-05` gagal membuka pop-up `#bookingModal` otomatis dari Beranda — konsisten dengan `TCM-04`).
  - **Spec 2 (`02-validasi-dan-batas.cy.js`):** **7 Pass, 1 Fail** (`TCA-14` membuktikan tanggal kemarin & jam lewat hari ini masih menyediakan tombol `+` aktif — konsisten dengan `TCM-09`).
  - **Total Keseluruhan Cypress:** **14 Pass, 2 Fail**, seluruh pengiriman data valid (`TCA-08`, `TCA-11`, `TCA-12`, `TCA-13`, `TCA-15`) ditahan aman oleh `cy.intercept` agar tidak masuk ke server GOR.

### Ringkasan Laporan Temuan Cacat — Bab VI.1 (`DEF-01` s.d. `DEF-07`)
- **2 Bug Fungsional (`Fail` — terverifikasi ulang 3 Des 2026):** `DEF-01` *(Dampak Tinggi — tanggal lampau & jam lewat masih punya tombol `+` aktif)* dan `DEF-02` *(Dampak Sedang — tombol "Ambil slot ini" di Beranda tidak otomatis membuka pop-up booking)*.
- **5 Temuan Kontrol, Kegunaan (ISO 40500), & Tampilan:** `DEF-03` *(Dampak Tinggi — kunci jadwal tanpa OTP, nomor fiktif `0800`, tanpa tombol batal)*, `DEF-04` *(Dampak Sedang — petunjuk 10–13 digit & tutup 00:00)*, `DEF-05` *(Dampak Sedang — pesan error kolom kosong belum menunjuk kolom spesifik)*, `DEF-06` *(Dampak Rendah — nama panjang terpotong di tabel)*, dan `DEF-07` *(Dampak Rendah — perbedaan istilah "Standard INT" vs "karpet standar BWF" & teks bawah agak redup)*.

> *Catatan: `README.md` ini adalah versi progres Hari 1–7 (Minggu 1 selesai) dan akan diperbarui kembali saat finalisasi proyek pada Hari 12.*
