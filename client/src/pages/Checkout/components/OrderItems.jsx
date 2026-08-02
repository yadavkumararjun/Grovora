import { ChevronRight, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../../../context/CartContext";

function OrderItems() {
  const navigate = useNavigate();

  const { cartItems } = useCart();

  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Order Items
          </h2>

          <p className="text-sm text-gray-500">
            {cartItems.length} item{cartItems.length > 1 ? "s" : ""} in your cart
          </p>
        </div>

        <button
          onClick={() => navigate("/cart")}
          className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
        >
          Edit
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Items */}
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-2xl border border-gray-100 p-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-50">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 object-contain"
                />
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.unit}
                </p>

                <p className="mt-1 text-sm font-medium text-green-700">
                  Qty: {item.quantity}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-lg font-bold text-gray-900">
                ₹{item.price * item.quantity}
              </p>

              <p className="text-sm text-gray-400">
                ₹{item.price} each
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-5 rounded-2xl bg-green-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <ShoppingBag
            size={18}
            className="text-green-700"
          />

          <p className="text-sm font-medium text-green-700">
            Please review your items before placing the order.
          </p>
        </div>
      </div>
    </section>
  );
}

export default OrderItems;