import { Navbar } from "@/components/public/Navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
