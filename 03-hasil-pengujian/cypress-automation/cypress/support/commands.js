// 1. Keyword: Buka halaman /booking (opsional dengan ?start_date=YYYY-MM-DD)
Cypress.Commands.add("bukaJadwal", (tanggal = "") => {
    const url = tanggal ? `/booking?start_date=${tanggal}` : "/booking";
    cy.visit(url);
    cy.get(".schedule-grid").should("be.visible");
});

// 2. Keyword: Klik slot kosong '+' pada jam & lapangan tertentu
Cypress.Commands.add("bukaModalBooking", (jam, lap) => {
    cy.get(`.add-slot[onclick*="openBooking('${jam}', ${lap}"]`).first().click();
    cy.get("#bookingModal").should("be.visible");
    cy.get("#dispTime").should("contain.text", jam);
    cy.get("#dispCourt").should("contain.text", `Lap ${lap}`);
});

// 3. Keyword: Isi kolom formulir pop-up booking
Cypress.Commands.add("isiFormBooking", (nama, wa, durasi = "1") => {
    cy.get("#custName").clear();
    if (nama) cy.get("#custName").type(nama);

    cy.get("#custPhone").clear();
    if (wa) cy.get("#custPhone").type(wa);

    if (durasi) cy.get("#custDuration").select(String(durasi));
});

// 4. Keyword: Klik Booking Sekarang, cek alert peringatan, lalu tutup modal
Cypress.Commands.add("cekPeringatanDanTutup", (teksDiharapkan) => {
    let pesanAlert = "";
    cy.then(() => {
        pesanAlert = "";
        cy.once("window:alert", (msg) => {
            pesanAlert = msg;
        });
    });

    cy.get("#btnSubmit").click();
    cy.then(() => {
        expect(pesanAlert).to.include(teksDiharapkan);
    });
    cy.get("#bookingModal .close-btn").click();
    cy.get("#bookingModal").should("not.be.visible");
});

// 5. Pengaman Anti-Kirim: Cegat POST /bookings/store agar TIDAK masuk server GOR
Cypress.Commands.add("pasangPengamanAntiKirim", () => {
    cy.intercept("POST", "**/bookings/store", {
        statusCode: 200,
        body: {
            success: true,
            message: "SIMULASI INTERCEPT AMAN - Tidak masuk ke server GOR Permata",
        },
    }).as("postBooking");
});