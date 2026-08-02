import { Home, MapPin, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAddress } from "../../../context/AddressContext";

function DeliveryAddressCard() {
  const navigate = useNavigate();
  const { address } = useAddress();

  if (!address) {
    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-gray-600">No delivery address found.</p>

        <button
          onClick={() => navigate("/address")}
          className="mt-4 rounded-xl bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700"
        >
          Add Address
        </button>
      </div>
    );
  }

  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Delivery Address
          </h2>

          <p className="text-sm text-gray-500">
            Your order will be delivered here.
          </p>
        </div>

        <button
          onClick={() => navigate("/address")}
          className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
        >
          Change
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Address Card */}
      <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100">
            <Home
              size={20}
              className="text-green-700"
            />
          </div>

          <div>
            <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
              {address.type || "Home"}
            </span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900">
          {address.fullName}
        </h3>

        <p className="mt-1 text-gray-600">
          +91 {address.phone}
        </p>

        <div className="mt-4 flex items-start gap-2">
          <MapPin
            size={18}
            className="mt-1 text-gray-500"
          />

          <div className="space-y-1 text-gray-700">
            <p>{address.house}</p>

            <p>{address.street}</p>

            {address.landmark && (
              <p>Near {address.landmark}</p>
            )}

            <p>
              {address.city}, {address.state}
            </p>

            <p>{address.pincode}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DeliveryAddressCard;