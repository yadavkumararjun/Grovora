import { Home, Phone, MapPin, Pencil, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function AddressCard({ address, onEdit }) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b bg-green-50 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100">
            <Home className="text-green-700" size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">Home</h2>
            <p className="text-sm text-gray-500">Default Delivery Address</p>
          </div>
        </div>

        <button
          onClick={onEdit}
          className="flex items-center gap-2 rounded-xl border border-green-600 px-4 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
        >
          <Pencil size={16} />
          Edit
        </button>
      </div>

      {/* Body */}
      <div className="space-y-5 p-6">
        {/* Name */}
        <div>
          <p className="text-lg font-semibold text-gray-900">
            {address.name}
          </p>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3 text-gray-600">
          <Phone size={18} />
          <span>+91 {address.phone}</span>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3 text-gray-600">
          <MapPin size={18} className="mt-1 shrink-0" />

          <div className="leading-7">
            <p>{address.house}</p>

            <p>{address.area}</p>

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

      {/* Footer */}
      <div className="border-t bg-gray-50 p-5">
        <button
          onClick={() => navigate("/checkout")}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 py-3 text-lg font-semibold text-white transition hover:bg-green-700"
        >
          Continue to Checkout
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default AddressCard;