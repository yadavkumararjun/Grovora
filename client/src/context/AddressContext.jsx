import { createContext, useContext, useEffect, useState } from "react";

const AddressContext = createContext();

export function AddressProvider({ children }) {
  const [address, setAddress] = useState(() => {
    const saved = localStorage.getItem("grovora-address");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (address) {
      localStorage.setItem("grovora-address", JSON.stringify(address));
    } else {
      localStorage.removeItem("grovora-address");
    }
  }, [address]);

  const saveAddress = (newAddress) => {
    setAddress(newAddress);
  };

  const clearAddress = () => {
    setAddress(null);
  };

  return (
    <AddressContext.Provider
      value={{
        address,
        saveAddress,
        clearAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
}

export function useAddress() {
  return useContext(AddressContext);
}