import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../../../context/CartContext";

function CartItem({ item }) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">

      <div className="flex gap-4">

        {/* Product Image */}

        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-green-50 p-2">
          <img
            src={item.image}
            alt={item.name}
            className="h-14 object-contain"
          />
        </div>

        {/* Product Details */}

        <div className="flex flex-1 flex-col">

          <div className="flex items-start justify-between gap-3">

            <div>

              <h2 className="text-base font-semibold text-gray-900">
                {item.name}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {item.unit}
              </p>             

            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
            >
              <Trash2 size={18} />
            </button>

          </div>

          {/* Bottom Row */}

          <div className="mt-4 flex items-center justify-between">

            {/* Price */}

            <div>

              <p className="text-lg font-bold text-green-700">
                ₹{item.price}
              </p>

              {item.originalPrice > item.price && (
                <p className="text-sm text-gray-400 line-through">
                  ₹{item.originalPrice}
                </p>
              )}

            </div>

            {/* Quantity */}

            <div className="flex items-center overflow-hidden rounded-xl border border-green-600">

              <button
                onClick={() => decreaseQuantity(item.id)}
                className="flex h-9 w-9 items-center justify-center transition hover:bg-green-50"
              >
                <Minus size={16} />
              </button>

              <span className="w-10 text-center text-sm font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="flex h-9 w-9 items-center justify-center transition hover:bg-green-50"
              >
                <Plus size={16} />
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CartItem;