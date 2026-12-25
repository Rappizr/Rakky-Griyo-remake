export type RoomType = "Kost" | "Kontrak";

export interface Room {
  id: string;
  slug: string;
  code: string;
  name: string;
  type: RoomType; // label utama / default
  floor: 1 | 2;
  areaSqm: number;
  pricePerMonth: number; // Harga Kost (/bln)
  pricePerYear: number;  // Harga Kontrak (/thn)
  status: "Tersedia" | "Terisi";
  featured?: boolean;
  facilities: string[];
  image: string;
  description: string;
}