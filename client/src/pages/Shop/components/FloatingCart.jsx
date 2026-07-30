import { ShoppingCart, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";

function FloatingCart() {
  const navigate = useNavigate();

  const { totalItems, totalAmount } = useCart();

  // Hide when cart is empty
  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[95%] max-w-lg -translate-x-1/2 py-3">

      <button
        onClick={() => navigate("/cart")}
        className="flex w-full items-center justify-between rounded-2xl bg-green-600 px-6 py-3 text-white shadow-2xl transition-all duration-300 hover:bg-green-700 hover:shadow-green-300/40"
      >
        {/* Left */}
        <div className="flex items-center gap-4">

          <div className="rounded-full bg-white/20 p-2">
            <ShoppingCart size={22} />
          </div>

          <div className="text-left">

            <h3 className="font-semibold">
              {totalItems} {totalItems === 1 ? "Item" : "Items"}
            </h3>

            <p className="text-sm text-green-100">
              ₹{totalAmount}
            </p>

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-2 font-semibold">

          View Cart

          <ArrowRight size={18} />

        </div>

      </button>

    </div>
  );
}

export default FloatingCart;