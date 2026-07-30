import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { useAddress } from "../../context/AddressContext";

import EmptyAddress from "./components/EmptyAddress";
import AddressForm from "./components/AddressForm";
import AddressCard from "./components/AddressCard";

function Address() {
  const navigate = useNavigate();

  const { address, saveAddress } = useAddress();

  const [showForm, setShowForm] = useState(false);

  if (!address && !showForm) {
    return (
      <main className="mx-auto min-h-screen max-w-3xl px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-gray-700 hover:text-green-600"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <EmptyAddress onAdd={() => setShowForm(true)} />
      </main>
    );
  }

  if (showForm) {
    return (
      <main className="mx-auto min-h-screen max-w-3xl px-4 py-6">
        <button
          onClick={() => setShowForm(false)}
          className="mb-6 flex items-center gap-2 text-gray-700 hover:text-green-600"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <AddressForm
          onSave={(data) => {
            saveAddress(data);
            setShowForm(false);
          }}
        />
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-gray-700 hover:text-green-600"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Delivery Address
        </h1>

        <p className="mt-2 text-gray-500">
          Where should we deliver your order?
        </p>
      </div>

      <AddressCard
        address={address}
        onEdit={() => setShowForm(true)}
      />
    </main>
  );
}

export default Address;