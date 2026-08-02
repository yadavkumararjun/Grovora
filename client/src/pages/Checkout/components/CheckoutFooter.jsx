import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../../../context/CartContext";

function CheckoutFooter() {
  const navigate = useNavigate();

  const { cartItems, clearCart } = useCart();

  const [loading, setLoading] = useState(false);

  const itemTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const total = itemTotal;

  const handlePlaceOrder = () => {
    if (loading || cartItems.length === 0) return;

    setLoading(true);

    // ============================================
    // Backend Flow (Later)
    // 1. Create Order
    // 2. Payment (Razorpay)
    // 3. Verify Payment
    // 4. Clear Cart
    // 5. Redirect to Success Page
    // ============================================

    clearCart();

    navigate("/order-success", {
      replace: true,
    });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4">
        {/* Total */}
        <div>
          <p className="text-sm text-gray-500">
            To Pay
          </p>

          <h2 className="text-2xl font-bold text-green-700">
            ₹{total}
          </h2>
        </div>

        {/* Place Order Button */}
        <button
          onClick={handlePlaceOrder}
          disabled={loading || cartItems.length === 0}
          className="flex items-center gap-2 rounded-2xl bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {loading ? "Placing Order..." : "Place Order"}

          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default CheckoutFooter;