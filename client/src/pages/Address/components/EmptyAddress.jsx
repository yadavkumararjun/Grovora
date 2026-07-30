import { MapPin, Plus } from "lucide-react";

function EmptyAddress({ onAdd }) {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center shadow-sm">

      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
        <MapPin size={40} className="text-green-600" />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-gray-900">
        No Delivery Address
      </h2>

      <p className="mt-3 max-w-md text-gray-500">
        Add your home address to continue your order.
      </p>

      <button
        onClick={onAdd}
        className="mt-8 flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
      >
        <Plus size={18} />
        Add Address
      </button>

    </div>
  );
}

export default EmptyAddress;