import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import OtpHeader from "./components/OtpHeader";
import OtpInput from "./components/OtpInput";
import ResendOtp from "./components/ResendOtp";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
console.log("VerifyOtp location.state:", location.state);
  const phone = location.state?.phone;
  const from = location.state?.from?.pathname || "/";

  const { login } = useAuth();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  // Prevent direct access to OTP page
  if (!phone) {
    return <Navigate to="/login" replace />;
  }
  

  const handleVerify = () => {
    const enteredOtp = otp.join("");

    if (enteredOtp !== "123456") {
      setError("Invalid OTP. Please try again.");
      return;
    }

    setError("");

    login({
      id: "usr_001",
      name: "Guest User",
      phone,
      isVerified: true,
      role: "customer",
    });
    console.log("Navigating to:", from);
    navigate(from, { replace: true });

  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <OtpHeader phone={phone} />

        <OtpInput
          otp={otp}
          setOtp={(value) => {
            setOtp(value);
            if (error) setError("");
          }}
        />

        {error && (
          <p className="mt-4 text-center text-sm font-medium text-red-500">
            {error}
          </p>
        )}

        <ResendOtp />

        <button
          onClick={handleVerify}
          disabled={otp.some((digit) => digit === "")}
          className="mt-8 w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Verify OTP
        </button>
      </div>
    </main>
  );
}

export default VerifyOtp;