import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

function EmptyCart() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">

      <ShoppingCart
        size={80}
        className="mb-6 text-gray-300"
      />

      <h2 className="text-2xl font-bold">
        Your cart is empty
      </h2>

      <p className="mt-2 text-gray-500">
        Looks like you haven't added anything yet.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
      >
        Continue Shopping
      </Link>

    </div>
  );
}

export default EmptyCart;