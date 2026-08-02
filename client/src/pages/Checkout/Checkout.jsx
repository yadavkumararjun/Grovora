import CheckoutHeader from "./components/CheckoutHeader";
import DeliveryAddressCard from "./components/DeliveryAddressCard";
import OrderItems from "./components/OrderItems";
import CouponCard from "./components/CouponCard";
import BillSummary from "./components/BillSummary";
import PlaceOrderButton from "./components/CheckoutFooter";
import { Navigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
function Checkout() {
  const {cartItems} = useCart();
  if(cartItems.length ===0){
    return <Navigate to="/cart" replace/>
  }
  return (
    <main className="min-h-screen bg-gray-50 pb-32">
      <div className="mx-auto max-w-4xl px-4 py-6">

        <CheckoutHeader />

        <div className="mt-6 space-y-5">

          <DeliveryAddressCard />

          <OrderItems />

          <CouponCard />

          <BillSummary />

        </div>

      </div>

      <PlaceOrderButton />

    </main>
  );
}

export default Checkout;