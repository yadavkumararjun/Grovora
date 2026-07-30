import { useEffect, useState } from "react";

function ResendOtp() {
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds === 0) return;

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <div className="mt-8 text-center">

      {seconds > 0 ? (
        <p className="text-gray-500">
          Resend OTP in
          <span className="ml-1 font-semibold">
            {seconds}s
          </span>
        </p>
      ) : (
        <button
          onClick={() => setSeconds(30)}
          className="font-semibold text-green-600 hover:text-green-700"
        >
          Resend OTP
        </button>
      )}

    </div>
  );
}

export default ResendOtp;