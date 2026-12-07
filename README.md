# Pengujian & QA Perangkat Lunak — Portal Booking GOR Permata Badminton Hall

Repositori tugas kelompok mata kuliah **Testing dan Quality Assurance (QA) Perangkat Lunak** (Program Studi Teknik Informatika S1, Universitas Pamulang, 2026).

- **Objek UMKM:** GOR Permata Badminton Hall — https://www.gorpermatabadminton.com/
- **Dosen Pengampu:** Asep Erlan Maulana, S.Kom., M.Kom
- **Kelas / Shift:** 07TPLE001 / Reguler C
- **Fokus Metode:** Black Box Testing (*Equivalence Partitioning*, *Boundary Value Analysis*, *Use Case Testing*) — 1 Jalur Manual (**Google Chrome**) + 1 Jalur Otomatis (**Cypress**) + Uji Performa Multi-Pengguna (**Grafana k6**)
- **Acuan Standar Internasional (>= 2022):**
  1. [ISO/IEC/IEEE 29119-5:2024](01-standar-ieee-iso/pdf-standar/iso-iec-ieee-29119-5-2024_compress.pdf) (*Keyword-Driven Testing*)
  2. [ISO/IEC 40500:2025](01-standar-ieee-iso/pdf-standar/W3C_WCAG_2.2_Accessibility_2023_ISO_40500_2025.pdf) (*W3C WCAG 2.2 — Input Assistance 3.3.1–3.3.3*)
  3. [ISTQB CTFL Syllabus v4.0.1 (2024)](01-standar-ieee-iso/pdf-standar/ISTQB_CTFL_Syllabus_v4.0.1_2024.pdf) (*Non-functional & Performance Testing — selaras ISO/IEC 25010:2023 & ISO/IEC/IEEE 29119-1:2022*)

---

## Tautan Dokumen & Berkas Utama

| Berkas / Folder | Keterangan | Tautan |
| :--- | :--- | :--- |
| **Laporan Dokumentasi QA Utama** | Berisi Cover berlogo UNPAM, Timeline 12 Hari, & draf lengkap Bab I s.d. Bab VI tuntas + Kajian 6 Jurnal SINTA 2–3 di Bab II.4 (52 halaman, Times New Roman monokrom, 71 gambar) | [Dokumentasi_Pengujian_QA_GOR_Permata.docx](05-laporan-akhir/Dokumentasi_Pengujian_QA_GOR_Permata.docx) |
| **Diagram Alur Pengujian (*Testing Flow*)** | Flowchart monokrom standar alur kerja QA Manual, Cypress, & Grafana k6 (`Gambar 3.1`) | [diagram_testing_flow_gor_permata.png](02-perencanaan-dan-desain-uji/diagram_testing_flow_gor_permata.png) |
| **Bukti Pengujian Manual** | 36 file screenshot asli Google Chrome (`TCM-01` s.d. `TCM-14`) | [03-hasil-pengujian/manual-testing/](03-hasil-pengujian/manual-testing/) |
| **Proyek Otomatisasi Cypress** | Konfigurasi, `fixtures/bookingData.json`, `support/commands.js` (`cy.intercept`), Spec 1 (`TCA-01`–`TCA-08`), & Spec 2 (`TCA-09`–`TCA-16`) | [03-hasil-pengujian/cypress-automation/](03-hasil-pengujian/cypress-automation/) |
| **Bukti Setup & Run Cypress** | 27 file screenshot instalasi, struktur folder, cek alamat kirim form, hasil Spec 1–2, & verifikasi ulang (`CY-01` s.d. `CY-26`) | [03-hasil-pengujian/cypress-evidence/](03-hasil-pengujian/cypress-evidence/) |
| **Uji Performa Multi-Pengguna (Grafana k6)** | Skrip aman read-only (`load-test-gor.js`), data metrik mentah (`hasil-ringkasan-k6.json`), & 6 file bukti (`K6-01` s.d. `K6-06`) untuk 25, 50, & 100 pengguna | [03-hasil-pengujian/k6-performance/](03-hasil-pengujian/k6-performance/) |
| **Standar Acuan Internasional** | 3 PDF resmi: ISO/IEC/IEEE 29119-5:2024, ISO/IEC 40500:2025, & ISTQB CTFL Syllabus v4.0.1 (2024) | [01-standar-ieee-iso/pdf-standar/](01-standar-ieee-iso/pdf-standar/) |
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
│   └── pdf-standar/                     # 3 PDF resmi: ISO 29119-5:2024, ISO 40500:2025, & ISTQB CTFL v4.0.1 (2024)
├── 02-perencanaan-dan-desain-uji/       # Diagram Alur Pengujian QA (diagram_testing_flow_gor_permata.png)
├── 03-hasil-pengujian/
│   ├── manual-testing/                  # 36 screenshot asli hasil uji manual Google Chrome (TCM-01 s.d. TCM-14)
│   ├── cypress-automation/              # Proyek Cypress: config, fixtures JSON, commands ISO 29119-5, Spec 1 & Spec 2
│   ├── cypress-evidence/                # 27 screenshot instalasi, struktur folder, cy.intercept, Spec 1–2, & verifikasi ulang
│   └── k6-performance/                  # Skrip Grafana k6 (25/50/100 user), JSON metrik mentah, & 6 bukti (K6-01 s.d. K6-06)
├── 04-wawancara-praktisi-qa/            # Folder bukti & transkrip wawancara praktisi QA (Hari 11)
└── 05-laporan-akhir/
    └── Dokumentasi_Pengujian_QA_GOR_Permata.docx  # Laporan utama QA (draf lengkap Bab I s.d. Bab VI tuntas)
```

---

## Diagram Alur Pengujian (*Testing Flow*)

Berikut alur kerja pengujian QA kelompok kami dari tahap eksplorasi, perancangan 30 kasus uji, eksekusi paralel Manual (Google Chrome) dan Otomatis (Cypress dengan pengaman `cy.intercept`), verifikasi ulang, hingga penyusunan *Defect Report*, uji performa multi-pengguna Grafana k6, evaluasi ISO, dan wawancara praktisi QA:

![Diagram Alur Pengujian QA (Testing Flow) Portal Booking GOR Permata](02-perencanaan-dan-desain-uji/diagram_testing_flow_gor_permata.png)

---

## Status Progres Saat Ini (Hari 1 s.d. Hari 10 — Bab I s.d. Bab VI & Jurnal SINTA 2–3 Tuntas)

| Tahap | Ringkasan Aktivitas | Status |
| :--- | :--- | :---: |
| **Hari 1 (28 Nov)** | Reset struktur proyek, penentuan 3 teknik Black Box & acuan ISO, kerangka dokumen & Bab II | Selesai |
| **Hari 2 (29 Nov)** | Eksplorasi awal aman situs GOR Permata, profil UMKM (Bab I), Test Plan & 30 Test Case (Bab III) | Selesai |
| **Hari 3 (30 Nov)** | Eksekusi 14 kasus uji manual Google Chrome (`TCM-01` s.d. `TCM-14`), 36 screenshot asli, & Bab IV | Selesai |
| **Hari 4 (1 Des)** | Instalasi Cypress v16.4.0 dari awal, setup `fixtures` JSON & `commands.js` (ISO 29119-5), pengaman `cy.intercept`, Spec 1 (`TCA-01`–`TCA-08`: 7 Pass, 1 Fail `TCA-05`), & Bab V.1 | Selesai |
| **Hari 5 (2 Des)** | Pembuatan & eksekusi Spec 2 (`02-validasi-dan-batas.cy.js`, `TCA-09`–`TCA-16`: 7 Pass, 1 Fail `TCA-14`), bukti `CY-17`–`CY-24`, & Bab V.2 lengkap | Selesai |
| **Hari 6 (3 Des)** | Verifikasi ulang penuh Cypress (`CY-25` & `CY-26`: 14 Pass, 2 Fail konsisten) & penyusunan Bab VI.1 (*Incident / Defect Report*: `DEF-01` s.d. `DEF-07`) | Selesai |
| **Hari 7 (4 Des)** | Tambah Diagram *Testing Flow* hitam-putih (`Gambar 3.1`) di Bab III.1, standarisasi penuh Times New Roman monokrom + Logo UNPAM di Cover, serta finalisasi draf Bab I–VI.1 | Selesai |
| **Hari 8 (5 Des)** | Instalasi **Grafana k6 v2.4.0**, uji performa multi-pengguna aman read-only (**25, 50, & 100 user** = 350 permintaan `GET`), tambah PDF **ISTQB CTFL v4.0.1 (2024)**, grafik perbandingan `K6-06`, & penyusunan **Bab VI.2** | Selesai |
| **Hari 9 (6 Des)** | Evaluasi mutu menyeluruh berdasarkan 3 standar internasional (`ISO 29119-5:2024`, `ISO 40500:2025`, & `ISTQB v4.0.1 / ISO 25010:2023`) serta peta rekomendasi perbaikan Prioritas 1–3 untuk UMKM (**Bab VI.3**) | Selesai |
| **Hari 10 (7 Des)** | Pencarian, verifikasi DOI/akreditasi, dan penyusunan kajian **6 jurnal ilmiah terakreditasi SINTA 2–3 (2024–2026)** pendukung EP, BVA, Use Case/E2E, Cypress, Grafana k6 Laravel, & WCAG 2.2 beserta Daftar Pustaka APA 7 (**Bab II.4**) | Selesai |
| **Hari 11–12 (8–9 Des)** | Wawancara praktisi QA (`Bab VII`) & finalisasi Daftar Isi, Bab VIII Penutup, PDF Final, & `README.md` | Berikutnya |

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

### Ringkasan Hasil Uji Performa Multi-Pengguna — Bab VI.2 (`Grafana k6 v2.4.0`)
- **Desain Uji Aman (*Read-Only*):** 3 tahap bertingkat (`25`, `50`, & `100` pengguna simulasi, tepat 1 putaran baca `GET /` & `GET /booking` per pengguna = **175 putaran selesai penuh, 0 terpotong, 350 permintaan**, tanpa `POST /bookings/store`). Syarat lulus (*thresholds*): gagal `< 5%` dan waktu muat 95% pengunjung tercepat (`p95`) `< 5 detik`.
- **Hasil per Tahap Beban:**
  - **25 User (50 permintaan):** `45/50` sukses (**90,0%**), `5` gagal, rata-rata `7,17 dtk`, 95% tercepat `14,75 dtk` — **Fail** *(mendekati batas kapasitas)*.
  - **50 User (100 permintaan):** `41/100` sukses (**41,0%**), `59` gagal, rata-rata `7,54 dtk`, 95% tercepat `15,00 dtk` — **Fail** *(mulai banyak timeout)*.
  - **100 User (200 permintaan):** `41/200` sukses (**20,5%**), `159` gagal, rata-rata `8,09 dtk`, 95% tercepat `15,00 dtk` — **Fail** *(server kewalahan)*.
- **Kesimpulan & Kesesuaian Standar:** Website dinyatakan **belum lulus (Fail)** untuk beban ramai 25–100 pengguna serentak (batas antrean *shared hosting* tertahan di **41–45 permintaan per gelombang**, dengan halaman Jadwal `/booking` sukses **16,6%** dibanding Beranda `/` **56,0%**). Prosedur pengujiannya sudah sesuai dengan **ISTQB CTFL v4.0.1 (2024)** (selaras **ISO/IEC 25010:2023**) & **ISO/IEC/IEEE 29119-5:2024**.

### Ringkasan Evaluasi Mutu & Rekomendasi Prioritas UMKM — Bab VI.3
- **Kelayakan Keseluruhan:** Website GOR Permata **cukup layak untuk operasional harian normal UMKM** (sepi hingga di bawah ~20 pengunjung bersamaan; **86,7%** kasus uji fungsional lulus), namun **belum siap menghadapi lonjakan ramai (25–100 orang)** dan perlu perbaikan segera pada jadwal lewat serta pengaman pesanan fiktif.
- **Urutan Prioritas Perbaikan UMKM (`Tabel 6.5`):**
  1. **Prioritas 1 (Mendesak, 1–7 Hari):** Matikan tombol `+` pada tanggal/jam lewat (`DEF-01`) & tambah pengaman nomor fiktif `0800`, batas konfirmasi WA/DP, serta tombol batal (`DEF-03`).
  2. **Prioritas 2 (Penting, 2–4 Minggu):** Aktifkan *cache* 15–30 detik & ringkas tampilan awal `/booking` menjadi 3–5 hari (temuan **Grafana k6**), perbaiki tombol *"Ambil slot ini"* di Beranda (`DEF-02`), serta lengkapi petunjuk 10–13 digit & pesan error spesifik per kolom (`DEF-04`, `DEF-05` — **ISO 40500**).
  3. **Prioritas 3 (Pelengkap, Menyusul):** Tambah *tooltip* nama panjang di tabel jadwal (`DEF-06`), seragamkan istilah *"Lapangan Standar BWF (Internasional)"*, dan terangkan warna teks bawah Beranda (`DEF-07`).

### Ringkasan Referensi Jurnal Ilmiah Terakreditasi (SINTA 2–3) — Bab II.4
- **6 Jurnal Nasional Terverifikasi Crossref & SINTA (2024–2026):**
  1. **Ismiati, Aditiawan, & Nurlaili (2024)** — *JUTIF* (**SINTA 2**, `10.52436/1.jutif.2024.5.4.1944`): Pengujian *Black Box* dengan *Equivalence Partitioning* pada formulir web (tingkat efektivitas 87,67%).
  2. **Putri & Susanto (2024)** — *Sinkron* (**SINTA 3**, `10.33395/sinkron.v8i2.13589`): Pengujian *Black Box* dengan *Boundary Value Analysis* & uji kelayakan website (kelayakan 83,33%, 5 bug ditemukan).
  3. **Alkhairi, Alkadri, & Utami (2024)** — *JIPI* (**SINTA 3**, `10.29100/jipi.v9i4.5626`): Pengujian alur lengkap pengguna (*End-to-End / Use Case Testing*) pada aplikasi web sistem informasi.
  4. **Prasetyo & Setiani (2025)** — *JIPI* (**SINTA 3**, `10.29100/jipi.v10i1.5760`): Perbandingan Selenium, **Cypress**, & Playwright — **Cypress** menempati peringkat terbaik karena paling cepat dan efisien.
  5. **Amartharizqi, Akbar, & Aditiawan (2026)** — *JIPI* (**SINTA 3**, `10.29100/jipi.v11i2.8156`): Uji beban (*Load Testing*) aplikasi web **Laravel** memakai **k6** (jumlah permintaan per detik/RPS, waktu tanggap, CPU, & memori).
  6. **Suryasih, Pratiwi, & Pradnyana (2026)** — *Sistemasi* (**SINTA 3**, `10.32520/stmsi.v15i4.5824`): Pengecekan kemudahan akses website di Indonesia berbasis **WCAG 2.2** (*ISO/IEC 40500:2025*), termasuk masalah kontras teks redup.

> *Catatan: `README.md` ini adalah versi progres Hari 1–10 (Bab I–VI & Kajian Jurnal SINTA Bab II.4 tuntas) dan akan diperbarui kembali saat finalisasi proyek pada Hari 12.*
