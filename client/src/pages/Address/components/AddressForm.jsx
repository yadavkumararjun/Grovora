import { useState } from "react";

function AddressForm({ onSave }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    house: "",
    street: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...form,
      type: "Home",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl bg-white p-6 shadow-sm"
    >
      <h2 className="text-2xl font-bold">
        Add Delivery Address
      </h2>

      <input
        name="fullName"
        placeholder="Full Name"
        value={form.fullName}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
        required
      />

      <input
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
        required
      />

      <input
        name="house"
        placeholder="House / Flat No."
        value={form.house}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
        required
      />

      <input
        name="street"
        placeholder="Street / Area"
        value={form.street}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
        required
      />

      <input
        name="landmark"
        placeholder="Landmark (Optional)"
        value={form.landmark}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
      />

      <input
        name="city"
        placeholder="City"
        value={form.city}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
        required
      />

      <input
        name="state"
        placeholder="State"
        value={form.state}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
        required
      />

      <input
        name="pincode"
        placeholder="Pincode"
        value={form.pincode}
        onChange={handleChange}
        className="w-full rounded-xl border p-3"
        required
      />

      <button
        className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
      >
        Save Address
      </button>
    </form>
  );
}

export default AddressForm;