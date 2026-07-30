import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import {useAuth} from "../../../context/AuthContext"
function PriceSummary() {
  const { totalAmount } = useCart();
  const navigate = useNavigate() ;
  const delivery = 0;
  const platformFee = 5;
  const grandTotal = totalAmount + delivery + platformFee;
  const { isAuthenticated } = useAuth();



const handleCheckout = () => {
  if (isAuthenticated) {
    navigate("/address");
  } else {
    navigate("/login");
  }
};
  

  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/40">
      
      <h2 className="mb-6 text-lg font-bold text-gray-800">
        Bill Details
      </h2>

      <div className="space-y-4 text-sm">
        
        {/* Item Total */}
        <div className="flex justify-between text-gray-600">
          <span className="font-semibold">Item Total</span>
          <span className="font-medium text-gray-900">₹{totalAmount}</span>
        </div>

        {/* Delivery Fee with Savings Highlight */}
        <div className="flex justify-between text-gray-600">
          <span className="flex items-center gap-1">
            Delivery Fee
            
          </span>
          <div className="flex items-center gap-2">
            <span className="text-gray-400 line-through">₹40</span>
            <span className="font-semibold text-emerald-600">FREE</span>
          </div>
        </div>

        {/* Platform Fee */}
        <div className="flex justify-between text-gray-600">
          <span className="flex items-center gap-1">
            Platform Fee
            
          </span>
          <span className="font-medium text-gray-900">
            ₹ {platformFee}
            </span>
        </div>

      </div>

      {/* Dashed Divider for a "Receipt" feel */}
      <div className="my-5 border-t-2 border-dashed border-gray-100" />

      {/* Total To Pay */}
      <div className="mb-6 flex items-center justify-between">
        <span className="text-base font-bold text-gray-800">To Pay</span>
        <span className="text-xl font-bold text-gray-900">₹{grandTotal}</span>
      </div>

      {/* Enhanced Checkout Button */}
      <button  onClick={handleCheckout} className="group flex w-full items-center justify-between rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white shadow-md transition-all hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-600/20 active:scale-[0.98]">
        <span>Proceed to Checkout</span>
        <span className="flex items-center gap-2">
          ₹{grandTotal}
          {/* Chevron Right Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </span>
      </button>

      {/* Trust Badge */}
      <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        Payments are 100% secure & encrypted
      </div>

    </div>
  );
}

export default PriceSummary;