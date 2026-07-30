import { useCart } from "../../context/CartContext";

import CartHeader from "./components/CartHeader";
import CartItem from "./components/CartItem";
import EmptyCart from "./components/EmptyCart";
import PriceSummary from "./components/PriceSummary";

function Cart() {
  const { cartItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <>
        <CartHeader />
        <EmptyCart />
      </>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <CartHeader />

      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          {/* Cart Items */}

          <div className="space-y-4">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Bill */}

          <div className="h-fit lg:sticky lg:top-24">
            <PriceSummary />
          </div>
        </div>
      </div>
    </main>
  );
}

export default Cart;
