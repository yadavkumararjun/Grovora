import { Plus, Minus } from "lucide-react";
import { useCart } from "../../../context/CartContext";

function ProductCard({ product }) {
  const {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const cartItem = cartItems.find(
    (item) => item.id === product.id
  );

  const quantity = cartItem?.quantity ?? 0;

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) /
            product.originalPrice) *
            100
        )
      : 0;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Discount Badge */}
      {discount > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow">
          {discount}% OFF
        </span>
      )}

      {/* Product Image */}
      <div className="flex h-48 items-center justify-center bg-gradient-to-b from-green-50 to-white p-5">
        <img
          src={product.image}
          alt={product.name}
          className="h-36 object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Content */}
      <div className="space-y-2 p-4">

        {/* Product Name */}
        <h3 className="line-clamp-1 text-base font-semibold text-gray-900">
          {product.name}
        </h3>

        {/* Description */}
        <p className="line-clamp-1 text-sm text-gray-500">
          {product.description}
        </p>

        {/* Unit */}
        <p className="text-sm font-medium text-gray-400">
          {product.unit}
        </p>

        {/* Price + Actions */}
        <div className="mt-3 flex items-end justify-between">

          {/* Price */}
          <div>
            <p className="text-xl font-bold text-green-700">
              ₹{product.price}
            </p>

            {product.originalPrice > product.price && (
              <p className="text-sm text-gray-400 line-through">
                ₹{product.originalPrice}
              </p>
            )}
          </div>

          {/* Actions */}
          {!product.stock ? (
            <button
              disabled
              className="cursor-not-allowed rounded-xl bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-500"
            >
              Out of Stock
            </button>
          ): quantity === 0 ? (
            <button
              onClick={() => addToCart(product)}
              className="flex items-center gap-1 rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-700"
            >
              <Plus size={16} />
              Add
            </button>
          ): (
            <div className="flex items-center overflow-hidden rounded-xl border border-green-600 bg-green-50">

              <button
                onClick={() => decreaseQuantity(product.id)}
                className="flex h-9 w-9 items-center justify-center transition hover:bg-green-100"
              >
                <Minus size={16} />
              </button>

              <span className="min-w-8 px-2 text-center text-sm font-semibold text-gray-800">
                {quantity}
              </span>

              <button
                onClick={() => increaseQuantity(product.id)}
                className="flex h-9 w-9 items-center justify-center transition hover:bg-green-100"
              >
                <Plus size={16} />
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default ProductCard;