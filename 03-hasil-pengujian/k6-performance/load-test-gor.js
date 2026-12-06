import http from "k6/http";
import { check, sleep } from "k6";
import { Trend, Rate } from "k6/metrics";

// 1. Pencatat metrik terpisah untuk tiap tingkat jumlah pengguna (25, 50, dan 100 user)
const durasi25User = new Trend("durasi_25_user", true);
const durasi50User = new Trend("durasi_50_user", true);
const durasi100User = new Trend("durasi_100_user", true);

const sukses25User = new Rate("sukses_25_user");
const sukses50User = new Rate("sukses_50_user");
const sukses100User = new Rate("sukses_100_user");

const BASE_URL = "https://www.gorpermatabadminton.com";

// 2. Pengaturan 3 tahap uji kapasitas & kecepatan (mengacu ISO 25010 & ISTQB v4.0.1)
export const options = {
    scenarios: {
        // Tahap 1: 25 user masuk bersamaan (25 x 2 halaman = 50 permintaan)
        uji_25_user: {
            executor: "per-vu-iterations",
            exec: "skenario25User",
            vus: 25,
            iterations: 1,
            startTime: "0s",
            maxDuration: "35s",
        },
        // Tahap 2: 50 user masuk bersamaan (50 x 2 halaman = 100 permintaan)
        uji_50_user: {
            executor: "per-vu-iterations",
            exec: "skenario50User",
            vus: 50,
            iterations: 1,
            startTime: "38s",
            maxDuration: "40s",
        },
        // Tahap 3: 100 user masuk bersamaan (100 x 2 halaman = 200 permintaan)
        uji_100_user: {
            executor: "per-vu-iterations",
            exec: "skenario100User",
            vus: 100,
            iterations: 1,
            startTime: "82s",
            maxDuration: "45s",
        },
    },
    // 3. Syarat batas kelulusan (expected result)
    thresholds: {
        http_req_failed: ["rate<0.05"],     // Target: gagal permintaan harus di bawah 5%
        http_req_duration: ["p(95)<5000"],  // Target: 95% halaman terbuka di bawah 5 detik
    },
};

// 4. Langkah yang dijalankan oleh setiap pengguna virtual (HANYA BACA / GET, aman bagi UMKM)
function alurPenggunaBacaHalaman(pencatatDurasi, pencatatSukses) {
    const aturanKoneksi = {
        timeout: "15s", // Jika server tidak membalas dalam 15 detik, dianggap gagal (timeout)
        headers: {
            "User-Agent": "Mozilla/5.0 (QA Load Test UNPAM - Read Only)",
        },
    };

    // Langkah A: Pengguna membuka halaman Beranda (GET /)
    const resBeranda = http.get(`${BASE_URL}/`, aturanKoneksi);
    const berandaOk = check(resBeranda, {
        "Beranda status 200 OK": (r) => r.status === 200,
        "Beranda memuat teks GOR Permata": (r) => Boolean(r.body && r.body.includes("GOR Permata")),
    });
    pencatatDurasi.add(resBeranda.timings.duration);
    pencatatSukses.add(berandaOk);

    // Langkah B: Jeda baca alami pengguna selama 2 detik sebelum melihat jadwal
    sleep(2);

    // Langkah C: Pengguna membuka halaman Jadwal Lapangan (GET /booking) — tanpa kirim POST
    const resBooking = http.get(`${BASE_URL}/booking`, aturanKoneksi);
    const bookingOk = check(resBooking, {
        "Jadwal /booking status 200 OK": (r) => r.status === 200,
        "Jadwal memuat tabel slot": (r) => Boolean(r.body && r.body.includes("schedule-grid")),
    });
    pencatatDurasi.add(resBooking.timings.duration);
    pencatatSukses.add(bookingOk);

    // Langkah D: Jeda 1 detik lalu selesai
    sleep(1);
}

// 5. Penghubung tiap tahap skenario ke pencatat metriknya masing-masing
export function skenario25User() {
    alurPenggunaBacaHalaman(durasi25User, sukses25User);
}

export function skenario50User() {
    alurPenggunaBacaHalaman(durasi50User, sukses50User);
}

export function skenario100User() {
    alurPenggunaBacaHalaman(durasi100User, sukses100User);
}