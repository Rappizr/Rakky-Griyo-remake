This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

rakky-griyo-asri/
├── public/
│   └── images/
│       ├── hero/                        # Aset banner / hero halaman utama
│       ├── rooms/                       # Foto-foto kamar (fallback/static)
│       ├── payment/                     # Gambar QRIS statis (jika perlu)
│       └── logo.png                     # Logo Rakky Griyo Asri
│
├── src/
│   ├── app/                             # [ROUTING & LAYOUT] Hanya merangkai halaman
│   │   ├── globals.css                  # Konfigurasi Tailwind & token design system
│   │   ├── layout.tsx                   # Root layout (font, metadata global)
│   │   ├── not-found.tsx                # Halaman 404 custom
│   │   │
│   │   ├── (public)/                    # Grup halaman publik (Calon Penyewa)
│   │   │   ├── layout.tsx               # Wrapper Navbar + Footer
│   │   │   ├── page.tsx                 # → home_room_explorer
│   │   │   ├── kamar/
│   │   │   │   └── [slug]/
│   │   │   │       ├── page.tsx         # → room_detail_live_calculator
│   │   │   │       └── loading.tsx      # Skeleton loading detail kamar
│   │   │   ├── checkout/
│   │   │   │   └── page.tsx             # → checkout_payment
│   │   │   └── cek-pesanan/
│   │   │       └── page.tsx             # → cek_pesanan_digital_receipt
│   │   │
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   │   └── page.tsx             # → owner_login (tanpa sidebar)
│   │   │   └── (dashboard)/             # Grup halaman wajib login (Owner)
│   │   │       ├── layout.tsx           # Wrapper Sidebar + Topbar Admin
│   │   │       ├── page.tsx             # → admin_command_center
│   │   │       ├── kamar/
│   │   │       │   └── page.tsx         # → kelola_kamar
│   │   │       ├── pesanan/
│   │   │       │   └── page.tsx         # → pesanan_penyewa
│   │   │       ├── keuangan/
│   │   │       │   └── page.tsx         # → keuangan_pembukuan
│   │   │       └── pengaturan/
│   │   │           └── page.tsx         # → pengaturan_website
│   │   │
│   │   └── api/                         # [API ROUTES] Khusus endpoint eksternal
│   │       └── webhooks/
│   │           └── payment/
│   │               └── route.ts         # Callback payment gateway (opsional)
│   │
│   ├── components/                      # [UI LAYER] Murni tampilan JSX + Tailwind
│   │   ├── ui/                          # Komponen atomik reusable
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Table.tsx
│   │   │
│   │   ├── public/                      # Komponen UI halaman penyewa
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── RoomFilter.tsx
│   │   │   ├── RoomCard.tsx
│   │   │   ├── RoomGallery.tsx
│   │   │   ├── LiveCalculator.tsx
│   │   │   ├── CheckoutForm.tsx
│   │   │   ├── BookingSearchForm.tsx
│   │   │   └── DigitalReceipt.tsx
│   │   │
│   │   └── admin/                       # Komponen UI dashboard pemilik kos
│   │       ├── Sidebar.tsx
│   │       ├── Topbar.tsx
│   │       ├── StatCard.tsx
│   │       ├── RecentBookingsWidget.tsx
│   │       ├── RoomTable.tsx
│   │       ├── RoomFormModal.tsx
│   │       ├── BookingTable.tsx
│   │       ├── BookingDetailModal.tsx
│   │       ├── FinanceSummaryCards.tsx
│   │       ├── FinanceTable.tsx
│   │       ├── FinanceFormModal.tsx
│   │       └── SettingsForm.tsx
│   │
│   ├── actions/                         # [BACKEND LOGIC] Server Actions (Mutasi Data)
│   │   ├── authActions.ts               # loginOwner, logoutOwner
│   │   ├── roomActions.ts               # createRoom, updateRoom, deleteRoom, toggleStatus
│   │   ├── bookingActions.ts            # createBooking, verifyPayment, cancelBooking
│   │   ├── financeActions.ts            # createExpense, deleteTransaction
│   │   └── settingsActions.ts           # updateWebsiteSettings
│   │
│   ├── services/                        # [DATA LOGIC] Query Read-Only ke Database
│   │   ├── roomService.ts               # getRooms, getRoomBySlug, getAvailableRooms
│   │   ├── bookingService.ts            # getBookingByCode, getAllBookings, getBookingStats
│   │   ├── financeService.ts            # getTransactions, getMonthlySummary
│   │   └── settingsService.ts           # getWebsiteSettings
│   │
│   ├── hooks/                           # [FRONTEND LOGIC] Custom React Hooks & State
│   │   ├── useLiveCalculator.ts         # Perhitungan durasi, add-on, & total biaya
│   │   ├── useRoomFilter.ts             # State pencarian & filter kamar
│   │   └── useReceiptPrint.ts           # Logic cetak/unduh struk digital
│   │
│   ├── lib/                             # [CORE UTILS] Helper murni & konfigurasi
│   │   ├── supabase/
│   │   │   ├── client.ts                # Supabase client (browser)
│   │   │   ├── server.ts                # Supabase client (Server Components / Actions)
│   │   │   └── middleware.ts            # Refresh session Supabase
│   │   ├── utils.ts                     # cn() (clsx + tailwind-merge), formatRupiah(), formatTanggal()
│   │   ├── constants.ts                 # Opsi fasilitas, status kamar, durasi sewa
│   │   └── validations.ts               # Skema validasi form (Zod)
│   │
│   ├── types/                           # [TYPE DEFINITIONS] Interface TypeScript
│   │   ├── room.ts                      # Tipe Room, RoomStatus, Facility
│   │   ├── booking.ts                   # Tipe Booking, BookingStatus, PaymentMethod
│   │   ├── finance.ts                   # Tipe Transaction, TransactionType
│   │   └── settings.ts                  # Tipe WebsiteSettings
│   │
│   └── middleware.ts                    # Proteksi akses /admin/* → redirect ke /admin/login
│
├── .env.local                           # Credential Supabase & env variables (jangan di-commit)
├── .env.example                         # Template env variables
├── .gitignore
├── eslint.config.mjs
├── next.config.ts                       # Konfigurasi image domain untuk next/image
├── package.json
├── postcss.config.mjs
└── tsconfig.json