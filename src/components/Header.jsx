import { ShoppingCart } from "lucide-react";

export default function Header({ count }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 shadow">
      <h1 className="text-2xl font-bold text-orange-600">Snack Shop</h1>
      {/* SEARCH GOES HERE */}
      <p className="flex items-center gap-1 font-bold">
        <ShoppingCart className="size-5" /> {count}
      </p>
    </header>
  );
}