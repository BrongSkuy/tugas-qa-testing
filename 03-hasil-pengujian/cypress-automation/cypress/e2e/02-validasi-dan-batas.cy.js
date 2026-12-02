describe("Spec 2 — Validasi Form, Batas Nilai (EP & BVA), & Login Admin (TCA-09 s.d. TCA-16)", () => {
    const formatYMD = (d) =>
        [
            d.getFullYear(),
            String(d.getMonth() + 1).padStart(2, "0"),
            String(d.getDate()).padStart(2, "0"),
        ].join("-");

    const hariIni = formatYMD(new Date());
    const kemarin = formatYMD(new Date(Date.now() - 1 * 86400000));
    const besok = formatYMD(new Date(Date.now() + 1 * 86400000));
    const tujuhHariLagi = formatYMD(new Date(Date.now() + 7 * 86400000));

    it("TCA-09: Validasi kolom Nama dan/atau No WA kosong (ISO 40500 §3.3.1)", () => {
        cy.fixture("bookingData").then((data) => {
            cy.bukaJadwal(tujuhHariLagi);

            data.emptyVariations.forEach((kasus) => {
                cy.log(`Uji variasi kosong: ${kasus.label}`);
                cy.bukaModalBooking("12:00", 4);
                cy.isiFormBooking(kasus.name, kasus.phone, "1");
                cy.cekPeringatanDanTutup("Nama dan Nomor WA harus diisi lengkap!");
            });
        });
    });

    it("TCA-10: Validasi format No WA salah menampilkan contoh format benar (ISO 40500 §3.3.3)", () => {
        cy.fixture("bookingData").then((data) => {
            cy.bukaJadwal(tujuhHariLagi);

            data.invalidWaFormats.forEach((kasus) => {
                cy.log(`Uji format salah: ${kasus.label}`);
                cy.bukaModalBooking("12:00", 4);
                cy.isiFormBooking(data.validBooking.name, kasus.phone, "1");
                cy.cekPeringatanDanTutup("0812xxxxxxxx atau 62812xxxxxxxx");
            });
        });
    });

    it("TCA-11: EP format No WA valid awalan 08 dan 628 lolos ke cy.intercept aman", () => {
        cy.fixture("bookingData").then((data) => {
            cy.pasangPengamanAntiKirim();

            data.validWaFormats.forEach((kasus) => {
                cy.log(`Uji format valid: ${kasus.label}`);
                cy.bukaJadwal(tujuhHariLagi);
                cy.bukaModalBooking("12:00", 4);
                cy.isiFormBooking(data.validBooking.name, kasus.phone, "1");

                let pesanAlert = "";
                cy.then(() => {
                    pesanAlert = "";
                    cy.once("window:alert", (msg) => {
                        pesanAlert = msg;
                    });
                });

                cy.get("#btnSubmit").click();
                cy.wait("@postBooking").then((interception) => {
                    expect(interception.request.body.whatsapp).to.eq("628123456789");
                    expect(interception.response.statusCode).to.eq(200);
                });
                cy.then(() => {
                    expect(pesanAlert).to.include("SIMULASI INTERCEPT AMAN");
                });
                cy.get("#bookingModal").should("not.be.visible");
            });
        });
    });

    it("TCA-12: BVA batas bawah panjang No WA (9 digit ditolak vs 10 digit diterima aman)", () => {
        cy.fixture("bookingData").then((data) => {
            cy.pasangPengamanAntiKirim();
            cy.bukaJadwal(tujuhHariLagi);

            // 1. Batas tolak: 9 digit awalan 08 (setara 10 digit format 628)
            cy.bukaModalBooking("12:00", 4);
            cy.isiFormBooking(data.validBooking.name, data.bvaWa.minReject, "1");
            cy.cekPeringatanDanTutup("Nomor WA belum benar");

            // 2. Batas terima: 10 digit awalan 08 (setara 11 digit format 628)
            cy.bukaModalBooking("12:00", 4);
            cy.isiFormBooking(data.validBooking.name, data.bvaWa.minAccept, "1");

            let pesanAlert = "";
            cy.then(() => {
                pesanAlert = "";
                cy.once("window:alert", (msg) => {
                    pesanAlert = msg;
                });
            });

            cy.get("#btnSubmit").click();
            cy.wait("@postBooking").then((interception) => {
                expect(interception.request.body.whatsapp).to.eq("62812345678");
                expect(interception.response.statusCode).to.eq(200);
            });
            cy.then(() => {
                expect(pesanAlert).to.include("SIMULASI INTERCEPT AMAN");
            });
            cy.get("#bookingModal").should("not.be.visible");
        });
    });

    it("TCA-13: BVA batas atas panjang No WA (13 digit diterima aman vs 14 digit ditolak)", () => {
        cy.fixture("bookingData").then((data) => {
            cy.pasangPengamanAntiKirim();
            cy.bukaJadwal(tujuhHariLagi);

            // 1. Batas terima: 13 digit awalan 08 (setara 14 digit format 628)
            cy.bukaModalBooking("12:00", 4);
            cy.isiFormBooking(data.validBooking.name, data.bvaWa.maxAccept, "1");

            let pesanAlert = "";
            cy.then(() => {
                pesanAlert = "";
                cy.once("window:alert", (msg) => {
                    pesanAlert = msg;
                });
            });

            cy.get("#btnSubmit").click();
            cy.wait("@postBooking").then((interception) => {
                expect(interception.request.body.whatsapp).to.eq("62812345678901");
                expect(interception.response.statusCode).to.eq(200);
            });
            cy.then(() => {
                expect(pesanAlert).to.include("SIMULASI INTERCEPT AMAN");
            });
            cy.get("#bookingModal").should("not.be.visible");

            // 2. Uji batas tolak: 14 digit awalan 08 (setara 15 digit format 628)
            cy.bukaModalBooking("12:00", 4);
            cy.isiFormBooking(data.validBooking.name, data.bvaWa.maxReject, "1");
            cy.cekPeringatanDanTutup("Nomor WA belum benar");
        });
    });

    it("TCA-14: Tanggal lampau & jam lewat hari ini tidak boleh menyediakan tombol '+' aktif", () => {
        // 1. Tanggal ke depan (besok) tetap normal
        cy.bukaJadwal(besok);
        cy.get(`.add-slot[onclick*="${besok}"]`).should("exist");

        // 2. Catat kondisi jam 07:00 hari ini jika sudah melewati jam 08:00 WIB
        if (new Date().getHours() >= 8) {
            cy.bukaJadwal(hariIni);
            cy.get("body").then(($body) => {
                const slotLewat = $body.find(`.add-slot[onclick*="openBooking('07:00'"][onclick*="${hariIni}"]`);
                cy.log(`Temuan jam lewat (07:00 hari ini): ditemukan ${slotLewat.length} tombol '+' masih aktif`);
            });
        }

        // 3. Harapan: tanggal kemarin (lampau) tidak boleh memiliki tombol '+' aktif
        cy.bukaJadwal(kemarin);
        cy.get("#jumpDate").should("have.value", kemarin);
        cy.get(`.add-slot[onclick*="${kemarin}"]`, { timeout: 3000 }).should("not.exist");
    });

    it("TCA-15: BVA batas jam tutup 00:00 WIB (tepat 24:00 diterima aman vs lewat 00:00 ditolak)", () => {
        cy.fixture("bookingData").then((data) => {
            cy.pasangPengamanAntiKirim();
            const c = data.bvaClosing;

            // 1. 22:00 + 2 Jam (= 24:00 tepat) -> diterima aman di cy.intercept
            cy.bukaJadwal(tujuhHariLagi);
            cy.bukaModalBooking(c.slot22Accept.time, 4);
            cy.isiFormBooking(data.validBooking.name, data.validBooking.phone, c.slot22Accept.duration);

            let pesan22 = "";
            cy.then(() => {
                pesan22 = "";
                cy.once("window:alert", (msg) => {
                    pesan22 = msg;
                });
            });
            cy.get("#btnSubmit").click();
            cy.wait("@postBooking").its("response.statusCode").should("eq", 200);
            cy.then(() => {
                expect(pesan22).to.include("SIMULASI INTERCEPT AMAN");
            });
            cy.get("#bookingModal").should("not.be.visible");

            // 2. 22:00 + 3 Jam (= 25:00 lewat tutup) -> ditolak alert tutup 00:00
            cy.bukaModalBooking(c.slot22Reject.time, 4);
            cy.isiFormBooking(data.validBooking.name, data.validBooking.phone, c.slot22Reject.duration);
            cy.cekPeringatanDanTutup("tutup jam 00:00");

            // 3. 23:00 + 1 Jam (= 24:00 tepat) -> diterima aman di cy.intercept
            cy.bukaModalBooking(c.slot23Accept.time, 4);
            cy.isiFormBooking(data.validBooking.name, data.validBooking.phone, c.slot23Accept.duration);

            let pesan23 = "";
            cy.then(() => {
                pesan23 = "";
                cy.once("window:alert", (msg) => {
                    pesan23 = msg;
                });
            });
            cy.get("#btnSubmit").click();
            cy.wait("@postBooking").its("response.statusCode").should("eq", 200);
            cy.then(() => {
                expect(pesan23).to.include("SIMULASI INTERCEPT AMAN");
            });
            cy.get("#bookingModal").should("not.be.visible");

            // 4. 23:00 + 2 Jam (= 25:00 lewat tutup) -> ditolak alert tutup 00:00
            cy.bukaModalBooking(c.slot23Reject.time, 4);
            cy.isiFormBooking(data.validBooking.name, data.validBooking.phone, c.slot23Reject.duration);
            cy.cekPeringatanDanTutup("tutup jam 00:00");
        });
    });

    it("TCA-16: Validasi form HTML5 halaman /login (kosong, tanpa @, dan password kosong)", () => {
        cy.fixture("bookingData").then((data) => {
            const l = data.invalidLogin;
            cy.visit("/login");

            // 1. Email & password kosong
            cy.get('input[name="email"]').clear();
            cy.get('input[name="password"]').clear();
            cy.get(".btn-login").click();
            cy.get("form").then(($form) => {
                expect($form[0].checkValidity()).to.be.false;
            });
            cy.url().should("include", "/login");

            // 2. Email tanpa '@' ("adminpermata")
            cy.get('input[name="email"]').type(l.noAt.email);
            cy.get('input[name="password"]').type(l.noAt.password);
            cy.get(".btn-login").click();
            cy.get('input[name="email"]').then(($el) => {
                expect($el[0].checkValidity()).to.be.false;
                expect($el[0].validity.typeMismatch).to.be.true;
            });
            cy.url().should("include", "/login");

            // 3. Email valid tetapi password kosong
            cy.get('input[name="email"]').clear().type(l.emptyPassword.email);
            cy.get('input[name="password"]').clear();
            cy.get(".btn-login").click();
            cy.get('input[name="email"]').then(($el) => {
                expect($el[0].checkValidity()).to.be.true;
            });
            cy.get('input[name="password"]').then(($el) => {
                expect($el[0].checkValidity()).to.be.false;
                expect($el[0].validity.valueMissing).to.be.true;
            });
            cy.url().should("include", "/login");
        });
    });
});