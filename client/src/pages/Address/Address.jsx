import { useState } from "react";
import { useAddress } from "../../context/AddressContext";
import EmptyAddress from "./components/EmptyAddress";
import AddressForm from "./components/AddressForm";
import AddressCard from "./components/AddressCard";

function Address() {
  

  const { address, saveAddress } = useAddress();

  const [showForm, setShowForm] = useState(false);

  if (!address && !showForm) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <EmptyAddress onAdd={() => setShowForm(true)} />
      </main>
    );
  }

  if (showForm) {
    return (
      <main className="mx-auto max-w-3xl p-6">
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
    <main className="mx-auto max-w-3xl p-6">
      <AddressCard address={address} />
    </main>
  );
}

export default Address;
