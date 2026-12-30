import { test, expect } from "@playwright/test";
import path from "path";

const BASE_URL = "http://localhost:3000";
const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL || "";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD || "";

// File foto untuk uji upload (pakai aset yang sudah ada di repo)
const FOTO_TEST = path.join(process.cwd(), "public/images/hero/Logo-Utama.png");

// Data test unik supaya mudah dilacak & tidak bentrok
const TS = Date.now().toString().slice(-4);
const NAMA_KAMAR = `Kamar E2E Test ${TS}`;
const HARGA_KAMAR = "1500000";
const NAMA_PENGHUNI = `Budi E2E ${TS}`;
const WA_PENGHUNI = `08123456${TS}`;
const EMAIL_PENGHUNI = `budi${TS}@mail.com`;

let checkoutUrl = "";
let kodeBooking = "";
let pinPenghuni = "";

test.describe.serial("Alur Bisnis Lengkap Rakky Griyo Asri", () => {
  test("1. Login Admin", async ({ page }) => {
    test.skip(
      !ADMIN_EMAIL || !ADMIN_PASSWORD,
      "Isi E2E_ADMIN_EMAIL dan E2E_ADMIN_PASSWORD dulu"
    );

    await page.goto(`${BASE_URL}/admin/login`);
    await page.getByLabel(/email/i).first().fill(ADMIN_EMAIL);
    await page.getByLabel(/kata sandi|password/i).first().fill(ADMIN_PASSWORD);
    await page.getByRole("button", { name: /masuk/i }).first().click();

    await expect(page).toHaveURL(/\/admin$/, { timeout: 10000 });
    await expect(
      page.getByRole("heading", { name: "Ringkasan Operasional Kost" })
    ).toBeVisible({ timeout: 10000 });
  });

  test("2. Admin cek & simpan Pengaturan Kost", async ({ page }) => {
    await page.goto(`${BASE_URL}/admin/pengaturan`);
    await expect(
      page.getByRole("heading", { name: /Pengaturan/i }).first()
    ).toBeVisible({ timeout: 10000 });

    const btnSimpan = page.getByRole("button", { name: /Simpan/i }).first();
    if (await btnSimpan.isVisible()) {
      await btnSimpan.click();
    }
  });

test("3. Admin tambah kamar baru + upload foto", async ({ page }) => {
    await page.goto(`${BASE_URL}/admin/kamar`);
    await page
      .getByRole("button", { name: /Tambah Kamar Baru/i })
      .first()
      .click();

    await page.getByPlaceholder("Contoh: Kamar VIP Suite A1").fill(NAMA_KAMAR);
    await page
      .getByPlaceholder("Contoh: Lantai 1 • 3m x 4m")
      .fill("Lantai 2 • 3m x 4m");
    await page.getByPlaceholder("1500000").fill(HARGA_KAMAR);

    // Upload foto jika ada input type="file"
    const fileInput = page.locator('input[type="file"]').first();
    if ((await fileInput.count()) > 0) {
      await fileInput.setInputFiles(FOTO_TEST);
    }

    // Pilih fasilitas
    await page.getByRole("button", { name: "AC Inverter" }).click();
    await page.getByRole("button", { name: "WiFi 100Mbps" }).click();

    const [resKamar] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes("/rest/v1/kamar") &&
          res.request().method() === "POST",
        { timeout: 15000 }
      ),
      page.getByRole("button", { name: /Simpan Kamar/i }).click(),
    ]);

    const status = resKamar.status();
    const body = await resKamar.text();
    expect(resKamar.ok(), `POST kamar gagal (${status}): ${body}`).toBeTruthy();

    await expect(
      page.getByText(NAMA_KAMAR).filter({ visible: true }).first()
    ).toBeVisible({
      timeout: 15000,
    });
  });

  test("4. Kamar muncul di Beranda & bisa difilter", async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole("button", { name: "Tersedia", exact: true }).click();
    await expect(
      page.getByText(NAMA_KAMAR).filter({ visible: true }).first()
    ).toBeVisible({
      timeout: 10000,
    });
  });

  test("5. Buka detail kamar & lanjut ke Checkout", async ({ page }) => {
    await page.goto(BASE_URL);

    // Cari link kartu kamar yang mengarah ke /kamar/... dan mengandung NAMA_KAMAR
    const kartuKamar = page
      .locator('a[href*="/kamar/"]', { hasText: NAMA_KAMAR })
      .filter({ visible: true })
      .first();

    if ((await kartuKamar.count()) > 0) {
      await kartuKamar.click();
    } else {
      // Cadangan: kalau kartu pakai tombol "Detail" terpisah di dalam container yang sama
      const slug = NAMA_KAMAR.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      await page.goto(`${BASE_URL}/kamar/${slug}`);
    }

    await expect(page).toHaveURL(/\/kamar\//, { timeout: 10000 });
    await expect(
      page
        .getByRole("heading", { name: NAMA_KAMAR })
        .filter({ visible: true })
        .first()
    ).toBeVisible({ timeout: 10000 });

    const linkCheckout = page
      .locator('a[href*="/checkout"]')
      .filter({ visible: true })
      .first();

    if ((await linkCheckout.count()) > 0) {
      await linkCheckout.click();
    } else {
      await page
        .locator("main")
        .getByRole("button", { name: /Pesan|Ajukan Sewa|Booking|Lanjut/i })
        .filter({ visible: true })
        .last()
        .click();
    }

    await expect(page).toHaveURL(/\/checkout/, { timeout: 10000 });
    // Simpan URL lengkap beserta ?unit=... untuk dipakai di test 6
    checkoutUrl = page.url();
  });

  test("6. Customer pesan kamar & dapatkan Kode Booking + PIN", async ({
    page,
  }) => {
    expect(
      checkoutUrl,
      "checkoutUrl kosong — jalankan suite dari langkah 1"
    ).toContain("/checkout");

    await page.goto(checkoutUrl);

    // Pastikan kamar yang dimuat di /checkout benar-benar NAMA_KAMAR sebelum submit
    await expect(
      page.getByText(NAMA_KAMAR).filter({ visible: true }).first()
    ).toBeVisible({ timeout: 10000 });

    await page.getByPlaceholder("Nama lengkap").fill(NAMA_PENGHUNI);
    await page.getByPlaceholder("08xx-xxxx-xxxx").fill(WA_PENGHUNI);
    await page.getByPlaceholder("email@contoh.com").fill(EMAIL_PENGHUNI);

    await page
      .getByRole("button", { name: /Konfirmasi & Ajukan Sewa/i })
      .first()
      .click();

    await expect(
      page.getByText(/Pengajuan Sewa Berhasil|RGA-/i).first()
    ).toBeVisible({
      timeout: 15000,
    });

    const kodeEl = page
      .locator("span.font-mono")
      .filter({ hasText: /^RGA-\d{4}-\d{4}$/ })
      .first();
    const pinEl = page
      .locator("span.font-mono")
      .filter({ hasText: /^\d{6}$/ })
      .first();

    kodeBooking = (await kodeEl.textContent())?.trim() || "";
    pinPenghuni = (await pinEl.textContent())?.trim() || "";

    expect(kodeBooking).toMatch(/^RGA-\d{4}-\d{4}$/);
    expect(pinPenghuni).toMatch(/^\d{6}$/);
  });

  test("7. Customer cek status pesanan di /cek-pesanan", async ({ page }) => {
    expect(
      kodeBooking,
      "kodeBooking kosong — jalankan test dari langkah 1"
    ).toMatch(/^RGA-\d{4}-\d{4}$/);

    await page.goto(`${BASE_URL}/cek-pesanan`);
    const inputCari = page.locator("input").filter({ visible: true }).first();
    await inputCari.fill(kodeBooking);

    const btnCek = page
      .getByRole("button", { name: /Cek|Cari|Lacak/i })
      .filter({ visible: true })
      .first();
    if (await btnCek.isVisible()) {
      await btnCek.click();
    } else {
      await inputCari.press("Enter");
    }

    await expect(
      page.getByText(NAMA_PENGHUNI).filter({ visible: true }).first()
    ).toBeVisible({
      timeout: 10000,
    });
  });

  test("8. Customer login Portal Penghuni pakai Kode Booking & PIN", async ({
    page,
  }) => {
    expect(
      kodeBooking,
      "kodeBooking kosong — jalankan suite dari langkah 1"
    ).toMatch(/^RGA-\d{4}-\d{4}$/);
    expect(
      pinPenghuni,
      "pinPenghuni kosong — jalankan suite dari langkah 1"
    ).toMatch(/^\d{6}$/);

    await page.goto(`${BASE_URL}/penghuni/login`);
    await page.getByPlaceholder(/WhatsApp|Booking/i).fill(kodeBooking);
    await page.getByPlaceholder(/PIN|6 digit/i).fill(pinPenghuni);
    await page.getByRole("button", { name: /Masuk/i }).first().click();

    await expect(page).toHaveURL(/\/penghuni$/, { timeout: 10000 });

    // Tunggu loading selesai dulu sebelum cek teks
    await expect(
      page.getByText("Memuat dashboard penghuni...")
    ).toBeHidden({ timeout: 10000 });

    await expect(
      page.getByText(NAMA_PENGHUNI).filter({ visible: true }).first()
    ).toBeVisible({ timeout: 10000 });

    await expect(
      page.getByText(NAMA_KAMAR).filter({ visible: true }).first()
    ).toBeVisible({ timeout: 10000 });
  });

test("9. Admin verifikasi pesanan & catat keuangan", async ({ page }) => {
    // Verifikasi pesanan
    await page.goto(`${BASE_URL}/admin/pesanan`);
    const row = page.locator("tr", { hasText: NAMA_PENGHUNI }).first();
    await expect(row).toBeVisible({ timeout: 10000 });
    await row.getByRole("button", { name: /Verifikasi/i }).click();
    await expect(row.getByText("Aktif")).toBeVisible({ timeout: 10000 });

    // Catat pemasukan di halaman Keuangan
    await page.goto(`${BASE_URL}/admin/keuangan`);
    await page
      .getByRole("button", { name: /Catat Transaksi/i })
      .filter({ visible: true })
      .first()
      .click();

    const modal = page
      .locator("form")
      .filter({ hasText: "Catat Transaksi Baru" });
    await expect(modal).toBeVisible({ timeout: 10000 });

    await modal.locator('input[type="date"]').fill("2026-12-30");

    await modal
      .getByPlaceholder("Contoh: Sewa Kamar / Tagihan Listrik")
      .fill(`Sewa ${NAMA_KAMAR} - ${NAMA_PENGHUNI}`);

    await modal
      .getByPlaceholder("0", { exact: true })
      .fill(HARGA_KAMAR);

    const [postRes] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes("transaksi_keuangan") &&
          res.request().method() === "POST",
        { timeout: 10000 }
      ),
      modal.getByRole("button", { name: "Simpan Transaksi" }).click(),
    ]);

    const status = postRes.status();
    const body = await postRes.text();
    expect(postRes.ok(), `POST gagal (${status}): ${body}`).toBeTruthy();

    // Tunggu modal tertutup dulu
    await expect(modal).toBeHidden({ timeout: 10000 });

    // Pastikan tab filter di posisi "Semua" dan tunggu data muncul
    await page
      .getByRole("button", { name: "Semua", exact: true })
      .filter({ visible: true })
      .first()
      .click();

    await expect(
      page
        .getByText(`Sewa ${NAMA_KAMAR} - ${NAMA_PENGHUNI}`)
        .filter({ visible: true })
        .first()
    ).toBeVisible({ timeout: 15000 });
      });


test("10. Admin Edit & Hapus Transaksi Keuangan (Update & Delete)", async ({
    page,
  }) => {
    const ketAwal = `Sewa ${NAMA_KAMAR} - ${NAMA_PENGHUNI}`;
    const ketEdit = `${ketAwal} (Lunas)`;

    const [getRes] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes("transaksi_keuangan") &&
          res.request().method() === "GET",
        { timeout: 10000 }
      ),
      page.goto(`${BASE_URL}/admin/keuangan`),
    ]);

    const bodyText = await getRes.text();
    expect(
      bodyText,
      `Data "${ketAwal}" tidak ditemukan di response GET transaksi_keuangan! Status: ${getRes.status()}`
    ).toContain(ketAwal);

    await expect(
      page.getByText("Memuat data transaksi...")
    ).toBeHidden({ timeout: 10000 });

    await page
      .getByRole("button", { name: "Semua", exact: true })
      .filter({ visible: true })
      .first()
      .click();

    await expect(
      page.getByText(ketAwal).filter({ visible: true }).first()
    ).toBeVisible({ timeout: 15000 });

    // --- UPDATE (Edit Transaksi) ---
    const row = page
      .locator("tr", { hasText: ketAwal })
      .filter({ visible: true })
      .first();

    // Tombol Edit adalah tombol pertama di kolom Aksi
    await row.locator("button").first().click();

    const modalEdit = page
      .locator("form")
      .filter({ hasText: "Edit Transaksi" });
    await expect(modalEdit).toBeVisible({ timeout: 10000 });

    await modalEdit
      .getByPlaceholder("Contoh: Sewa Kamar / Tagihan Listrik")
      .fill(ketEdit);

    const [patchRes] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes("transaksi_keuangan") &&
          res.request().method() === "PATCH",
        { timeout: 10000 }
      ),
      modalEdit.getByRole("button", { name: "Simpan Perubahan" }).click(),
    ]);
    expect(patchRes.ok()).toBeTruthy();

    await expect(modalEdit).toBeHidden({ timeout: 10000 });
    await expect(
      page.getByText(ketEdit).filter({ visible: true }).first()
    ).toBeVisible({ timeout: 10000 });

    // --- DELETE (Hapus Transaksi) ---
    const rowUpdated = page
      .locator("tr", { hasText: ketEdit })
      .filter({ visible: true })
      .first();

    // Tombol Hapus adalah tombol kedua (terakhir) di kolom Aksi
    await rowUpdated.locator("button").last().click();

    const [delRes] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes("transaksi_keuangan") &&
          res.request().method() === "DELETE",
        { timeout: 10000 }
      ),
      page
        .getByRole("button", { name: /Hapus|Ya, Hapus/i })
        .filter({ visible: true })
        .last()
        .click(),
    ]);
    expect(delRes.ok()).toBeTruthy();

    await expect(
      page.getByText(ketEdit).filter({ visible: true })
    ).toHaveCount(0, { timeout: 10000 });
  });

  test("11. Admin Edit & Hapus Kamar (Update & Delete)", async ({ page }) => {
    const namaKamarEdit = `${NAMA_KAMAR} Edited`;

    await page.goto(`${BASE_URL}/admin/kamar`);
    await expect(
      page.getByText(NAMA_KAMAR).filter({ visible: true }).first()
    ).toBeVisible({ timeout: 10000 });

    // --- UPDATE (Edit Kamar) ---
    const rowKamar = page
      .locator("tr, div.rounded-3xl", { hasText: NAMA_KAMAR })
      .filter({ visible: true })
      .last();

    const btnEdit = rowKamar.getByRole("button", { name: /Edit/i }).first();
    if (await btnEdit.isVisible()) {
      await btnEdit.click();
    } else {
      await rowKamar.locator("button").first().click();
    }

    await page
      .getByPlaceholder("Contoh: Kamar VIP Suite A1")
      .fill(namaKamarEdit);

    await page
      .getByRole("button", { name: /Simpan/i })
      .filter({ visible: true })
      .last()
      .click();

    await expect(
      page.getByText(namaKamarEdit).filter({ visible: true }).first()
    ).toBeVisible({ timeout: 10000 });

    // --- DELETE (Hapus Kamar) ---
    const rowKamarEdit = page
      .locator("tr, div.rounded-3xl", { hasText: namaKamarEdit })
      .filter({ visible: true })
      .last();

    const btnHapus = rowKamarEdit.getByRole("button", { name: /Hapus/i }).first();
    if (await btnHapus.isVisible()) {
      await btnHapus.click();
    } else {
      await rowKamarEdit.locator("button").last().click();
    }

    await page
      .getByRole("button", { name: /Hapus|Ya, Hapus/i })
      .filter({ visible: true })
      .last()
      .click();

    await expect(
      page.getByText(namaKamarEdit).filter({ visible: true })
    ).toHaveCount(0, { timeout: 10000 });
  });

  test("12. Admin Hapus Pesanan Dummy (Cleanup)", async ({ page }) => {
    await page.goto(`${BASE_URL}/admin/pesanan`);
    const row = page
      .locator("tr", { hasText: NAMA_PENGHUNI })
      .filter({ visible: true })
      .first();
    await expect(row).toBeVisible({ timeout: 10000 });

    const btnHapus = row.getByRole("button", { name: /Hapus/i }).first();
    if (await btnHapus.isVisible()) {
      await btnHapus.click();
    } else {
      await row.locator("button").last().click();
    }

    await page
      .getByRole("button", { name: /Hapus|Ya, Hapus/i })
      .filter({ visible: true })
      .last()
      .click();

    await expect(
      page.getByText(NAMA_PENGHUNI).filter({ visible: true })
    ).toHaveCount(0, { timeout: 10000 });
    });
});