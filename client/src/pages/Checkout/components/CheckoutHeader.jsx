import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CheckoutHeader() {
  const navigate = useNavigate();

  return (
    <header className="flex items-center gap-4">

      <button
        onClick={() => navigate(-1)}
        className="rounded-full border bg-white p-2 transition hover:bg-gray-100"
      >
        <ArrowLeft size={20} />
      </button>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Checkout
        </h1>

        <p className="text-sm text-gray-500">
          Review your order before placing it.
        </p>
      </div>

    </header>
  );
}

export default CheckoutHeader;