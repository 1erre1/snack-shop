import { ShoppingCart } from "lucide-react";
import { NavLink } from "react-router";
import logo from "../assets/logo.png";

export default function Header({ count }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 border-b ">
      <div className="flex items-center gap-4">
        <NavLink to="/" className="cursor-pointer hover:underline">Home</NavLink>
        <NavLink to="/shop" className="cursor-pointer hover:underline">
          Shop
        </NavLink>
      </div>
      <NavLink to="/" className="cursor-pointer hover:underline transition-all duration-300 ease-out hover:scale-110 hover:-rotate-3 hover:-translate-y-1 active:scale-95">
        <img src={logo} alt="Denji's Fridge" className="h-auto size-40" />
      </NavLink>

      <div className="flex items-center gap-4">
        <NavLink to="/cart" className="cursor-pointer hover:underline">
          <p className="flex items-center gap-2">
            <ShoppingCart className="size-5" />
            <span>{count}</span>
          </p>
        </NavLink>
      </div>
    </header>
  );
}