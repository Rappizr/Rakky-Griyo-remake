import { Suspense } from "react";
import { CheckoutClient } from "@/components/public/CheckoutClient";

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F5F2EC] text-xs text-[#0D1E2B]/60">
          Memuat halaman checkout...
        </div>
      }
    >
      <CheckoutClient />
    </Suspense>
  );
}