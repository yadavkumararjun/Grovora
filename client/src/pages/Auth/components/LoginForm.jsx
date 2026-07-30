import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";


function LoginForm() {
  const [phone, setPhone] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (phone.length !== 10) {
      alert("Enter a valid mobile number");
      return;
    }
console.log("Login location.state:", location.state);
    navigate("/verify-otp", {
  state: {
    phone,
    from: location.state?.from,
  },
});
  };

  return (
    <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm">

      <label className="mb-2 block font-medium text-gray-700">
        Mobile Number
      </label>

      <div className="flex overflow-hidden rounded-xl border">

        <div className="flex items-center bg-gray-100 px-4 font-semibold">
          +91
        </div>

        <input
          type="tel"
          maxLength={10}
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value.replace(/\D/g, ""))
          }
          placeholder="9876543210"
          className="w-full p-3 outline-none"
        />

      </div>

      <button
        onClick={handleContinue}
        className="mt-6 w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
      >
        Continue
      </button>

      <p className="mt-5 text-center text-sm text-gray-500">
        By continuing you agree to our Terms & Privacy Policy.
      </p>

    </div>
  );
}

export default LoginForm;