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
    type: "Home", // Now dynamic instead of hardcoded
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleTypeSelect = (type) => {
    setForm((prev) => ({ ...prev, type }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-lg space-y-5 rounded-3xl bg-white p-6 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-gray-800">Delivery Address</h2>

      {/* Contact Info */}
      <div className="space-y-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          autoComplete="name"
          value={form.fullName}
          onChange={handleChange}
          className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          autoComplete="tel"
          maxLength={10}
          pattern="[0-9]{10}"
          title="Please enter a valid 10-digit phone number"
          className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
          required
        />
      </div>

      {/* Address Info */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            name="house"
            placeholder="House / Flat No."
            value={form.house}
            onChange={handleChange}
            autoComplete="address-line1"
            className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            required
          />

          <input
            type="text"
            name="street"
            placeholder="Street / Area"
            value={form.street}
            onChange={handleChange}
            autoComplete="address-line2"
            className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            required
          />
        </div>

        <input
          type="text"
          name="landmark"
          placeholder="Landmark (Optional)"
          value={form.landmark}
          onChange={handleChange}
          className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            autoComplete="address-level2"
            className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            required
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
            autoComplete="address-level2"
            className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            required
          />
        </div>

        <input
          type="tel"
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
          autoComplete="postal-code"
          maxLength={6}
          pattern="[0-9]{6}"
          className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 sm:w-1/2"
          required
        />
      </div>

      {/* Address Type Selection */}
      <div className="pt-2">
        <p className="mb-2 text-sm text-gray-500">Save address as</p>
        <div className="flex gap-3">
          {["Home", "Work", "Other"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => handleTypeSelect(type)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                form.type === type
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-xl bg-green-600 py-3.5 font-semibold text-white transition-colors hover:bg-green-700 active:bg-green-800"
      >
        Save Address
      </button>
    </form>
  );
}

export default AddressForm;