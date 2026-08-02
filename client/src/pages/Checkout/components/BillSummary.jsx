import { useCart } from "../../../context/CartContext";

function BillSummary() {
  const { cartItems } = useCart();

  const itemTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = 0;
  const platformFee = 0;

  const total = itemTotal;

  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-bold text-gray-900">Bill Details</h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Item Total</span>

          <span className="font-medium">₹{itemTotal}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-600">Delivery Fee</span>

          <span className="font-semibold text-green-600">FREE 🎉</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-600">Platform Fee</span>

          <span className="font-semibold text-green-600">FREE 🎉</span>
        </div>

        <hr />

        <div className="flex items-center justify-between text-lg font-bold">
          <span>To Pay</span>

          <span className="text-green-700">₹{total}</span>
        </div>
      </div>

      
    </section>
  );
}

export default BillSummary;
