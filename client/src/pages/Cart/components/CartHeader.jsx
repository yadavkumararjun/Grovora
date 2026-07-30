import { ArrowLeft, Lock, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";

export default function CartHeader() {
  const navigate = useNavigate();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      {/* Container: Expands on desktop, keeps tight padding on mobile */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Section: Navigation & Title */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back to previous page"
            className="group flex items-center gap-2 rounded-full p-2 text-gray-600 transition-all hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 sm:rounded-lg sm:px-3 sm:py-2"
          >
            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
            <span className="hidden text-sm font-medium sm:block">Back</span>
          </button>

          {/* Vertical divider visible only on larger screens */}
          <div className="hidden h-6 w-px bg-gray-200 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-3">
            {/* Visual anchor for the header, hidden on mobile to save space */}
            <div className="hidden rounded-lg bg-gray-50 p-2 sm:block">
              <ShoppingBag size={20} className="text-gray-700" />
            </div>
            
            <div className="flex flex-col justify-center sm:flex-row sm:items-baseline sm:gap-2">
              <h1 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl">
                My Cart
              </h1>
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                <span className="sm:hidden">• </span>
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
        </div>

        {/* Right Section: Trust Badge (Common in real e-commerce apps) */}
        <div className="flex items-center gap-1.5 text-gray-600">
          <Lock size={16} className="text-emerald-600" />
          <span className="text-xs font-medium sm:text-sm">
            <span className="hidden sm:inline">Secure </span>Checkout
          </span>
        </div>
        
      </div>
    </header>
  );
}