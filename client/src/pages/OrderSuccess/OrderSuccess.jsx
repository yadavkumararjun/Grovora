import { useEffect } from "react";

import SuccessAnimation from "./components/SuccessAnimation";
import DeliveryInfo from "./components/DeliveryInfo";
import ActionButtons from "./components/ActionButtons";

import { useCart } from "../../context/CartContext";

function OrderSuccess() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-sm">
        <SuccessAnimation />

        <DeliveryInfo />

        <ActionButtons />
      </div>
    </main>
  );
}

export default OrderSuccess;