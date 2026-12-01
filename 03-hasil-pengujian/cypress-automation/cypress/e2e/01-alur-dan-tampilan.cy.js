describe("Spec 1 — Alur Utama, Tampilan, Tarif, & Pengaman Anti-Kirim (TCA-01 s.d. TCA-08)", () => {
    const formatYMD = (d) =>
        [
            d.getFullYear(),
            String(d.getMonth() + 1).padStart(2, "0"),
            String(d.getDate()).padStart(2, "0"),
        ].join("-");

    const hariIni = formatYMD(new Date());
    const besok = formatYMD(new Date(Date.now() + 1 * 86400000));
    const tujuhHariLagi = formatYMD(new Date(Date.now() + 7 * 86400000));

    it("TCA-01: Mengunjungi seluruh halaman publik website GOR Permata", () => {
        cy.visit("/");
        cy.contains("Main badminton lebih seru").should("be.visible");

        cy.visit("/fasilitas/lapangan");
        cy.get("h1").should("contain.text", "Lapangan Standar INT");

        cy.visit("/fasilitas/umum");
        cy.get("h1").should("contain.text", "Fasilitas Umum");

        cy.visit("/fasilitas/tunggu");
        cy.get("h1").should("contain.text", "Ruang Tunggu");

        cy.visit("/fasilitas/parkir");
        cy.get("h1").should("contain.text", "Area Parkir");

        cy.visit("/booking");
        cy.get(".schedule-grid").should("be.visible");

        cy.visit("/login");
        cy.contains("Admin Login").should("be.visible");
    });

    it("TCA-02: Pindah tanggal jadwal via ?start_date= lalu kembali ke HARI INI", () => {
        cy.bukaJadwal(besok);
        cy.url().should("include", `start_date=${besok}`);
        cy.get("#jumpDate").should("have.value", besok);

        cy.contains("button", "HARI INI").click();
        cy.url().should("include", `start_date=${hariIni}`);
        cy.get("#jumpDate").should("have.value", hariIni);
    });

    it("TCA-03: Buka pop-up booking, isi sementara, tutup '×', lalu cek reset form", () => {
        cy.bukaJadwal();
        cy.bukaModalBooking("12:00", 1);

        cy.isiFormBooking("Tes Sementara", "081234", "2");
        cy.get("#dispTotal").should("have.text", "Rp 80.000");

        cy.get("#bookingModal .close-btn").click();
        cy.get("#bookingModal").should("not.be.visible");

        // Buka kembali slot yang sama untuk memastikan form ter-reset
        cy.bukaModalBooking("12:00", 1);
        cy.get("#custName").should("have.value", "");
        cy.get("#custPhone").should("have.value", "");
        cy.get("#custDuration").should("have.value", "1");
        cy.get("#dispTotal").should("have.text", "Rp 40.000");
        cy.get("#bookingModal .close-btn").click();
    });

    it("TCA-04: Klik slot yang sudah terisi menampilkan alert info & tidak membuka modal", () => {
        cy.bukaJadwal();
        let pesanAlert = "";
        cy.once("window:alert", (msg) => {
            pesanAlert = msg;
        });

        cy.get('.booked-box[data-status="confirmed"]').first().click();
        cy.then(() => {
            expect(pesanAlert).to.include("SUDAH DIKONFIRMASI");
        });
        cy.get("#bookingModal").should("not.be.visible");
    });

    it("TCA-05: Klik 'Ambil slot ini' dari Beranda & catat perilaku modal di /booking", () => {
        cy.visit("/");
        cy.contains("a", "Ambil slot ini").click();
        cy.url().should("include", "/booking?date=");

        cy.get("#bookingModal").then(($modal) => {
            const terbukaOtomatis = $modal.is(":visible");
            cy.log(`Temuan konsisten TCM-04: Modal terbuka otomatis? ${terbukaOtomatis}`);
            expect(terbukaOtomatis).to.eq(false);
        });
    });

    it("TCA-06: Cek label dan contoh format input di modal booking & halaman /login (ISO 40500 §3.3.2)", () => {
        cy.bukaJadwal();
        cy.bukaModalBooking("12:00", 1);

        cy.get("#bookingModal").should("contain.text", "BOOKING ATAS NAMA");
        cy.get("#custName").should("have.attr", "placeholder", "Masukkan nama...");
        cy.get("#bookingModal").should("contain.text", "NO WHATSAPP (CONTOH: 0812... ATAU 62812...)");
        cy.get("#custPhone").should("have.attr", "placeholder", "0812345678");
        cy.get("#bookingModal").should("contain.text", "DURASI MAIN");
        cy.get("#bookingModal .close-btn").click();

        cy.visit("/login");
        cy.contains("label", "Email Address").should("be.visible");
        cy.get('input[name="email"]')
            .should("have.attr", "placeholder", "admin@permata.com")
            .and("have.attr", "required");
        cy.contains("label", "Password").should("be.visible");
        cy.get('input[name="password"]').should("have.attr", "required");
    });

    it("TCA-07: BVA pilihan durasi 1–5 Jam menghitung total tarif Rp 40.000 s.d. Rp 200.000", () => {
        cy.fixture("bookingData").then((data) => {
            cy.bukaJadwal();
            cy.bukaModalBooking("12:00", 1);

            data.bvaDurationPrices.forEach((item) => {
                cy.get("#custDuration").select(item.duration);
                cy.get("#dispTotal").should("have.text", item.total);
            });

            cy.get("#bookingModal .close-btn").click();
        });
    });

    it("TCA-08: Pengaman cy.intercept menahan pengiriman POST /bookings/store secara aman", () => {
        cy.fixture("bookingData").then((data) => {
            cy.pasangPengamanAntiKirim();
            cy.bukaJadwal(tujuhHariLagi);
            cy.bukaModalBooking("07:00", 4);

            const v = data.validBooking;
            cy.isiFormBooking(v.name, v.phone, v.duration);

            let pesanAlert = "";
            cy.once("window:alert", (msg) => {
                pesanAlert = msg;
            });

            cy.get("#btnSubmit").click();

            cy.wait("@postBooking").then((interception) => {
                expect(interception.request.body).to.include({
                    name: v.name,
                    whatsapp: "6280000000000",
                    duration: Number(v.duration),
                });
                expect(interception.response.statusCode).to.eq(200);
            });

            cy.then(() => {
                expect(pesanAlert).to.include("SIMULASI INTERCEPT AMAN");
            });
        });
    });
});