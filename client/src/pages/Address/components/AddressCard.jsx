import { Home, Phone, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

function AddressCard({ address }) {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">

      <div className="flex items-center gap-3">

        <div className="rounded-full bg-green-100 p-3">
          <Home className="text-green-700" />
        </div>

        <div>
          <h2 className="text-xl font-bold">
            Home
          </h2>
        </div>

      </div>

      <div className="mt-6">

        <h3 className="font-semibold">
          {address.fullName}
        </h3>

        <div className="mt-3 flex gap-2 text-gray-600">
          <Phone size={18} />
          {address.phone}
        </div>

        <div className="mt-3 flex gap-2 text-gray-600">
          <MapPin size={18} />

          <p>
            {address.house},
            <br />
            {address.street},
            <br />
            {address.landmark && (
              <>
                {address.landmark},
                <br />
              </>
            )}
            {address.city},
            <br />
            {address.state} - {address.pincode}
          </p>

        </div>

      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="mt-8 w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
      >
        Deliver Here
      </button>

    </div>
  );
}

export default AddressCard;